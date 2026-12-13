import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();
const CHUNK_SIZE = 1000;
const CHUNK_OVERLAP = 200;

function chunkText(text: string): string[] {
  const clean = text.replace(/\u0000/g, '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const chunks: string[] = [];
  let start = 0;
  while (start < clean.length) {
    chunks.push(clean.slice(start, start + CHUNK_SIZE));
    start += CHUNK_SIZE - CHUNK_OVERLAP;
  }
  return chunks;
}

async function embedText(text: string, geminiKey?: string): Promise<number[]> {
  if (!geminiKey) return [];
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${encodeURIComponent(geminiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'models/text-embedding-004',
        content: { parts: [{ text }] },
      }),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { embedding?: { values?: number[] } };
    return data.embedding?.values ?? [];
  } catch {
    return [];
  }
}

async function main() {
  const school = await prisma.school.findFirst({ where: { code: 'DEMO-HS-01' } });
  if (!school) {
    console.error('Demo school DEMO-HS-01 not found. Run prisma:seed first.');
    process.exit(1);
  }

  const docsDir = path.join(__dirname, '..', 'src', 'document');
  const pdfFiles = fs.readdirSync(docsDir).filter((f) => f.toLowerCase().endsWith('.pdf'));
  console.log(`Found ${pdfFiles.length} PDF files in ${docsDir}`);

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfMod = require('pdf-parse');
  const geminiKey = process.env.GEMINI_API_KEY;

  for (const fileName of pdfFiles) {
    const filePath = path.join(docsDir, fileName);
    const buffer = fs.readFileSync(filePath);
    let parsedText = '';
    let numpages = 1;

    if (typeof pdfMod === 'function') {
      const res = await pdfMod(buffer);
      parsedText = res.text ?? '';
      numpages = res.numpages ?? 1;
    } else if (typeof pdfMod?.PDFParse === 'function') {
      const parser = new pdfMod.PDFParse({ data: buffer });
      const res = await parser.getText();
      parsedText = res.text ?? '';
      numpages = res.total ?? 1;
    }

    if (!parsedText || parsedText.trim().length < 50) {
      console.warn(`[WARN] ${fileName} appears to be scanned/empty (needs OCR). Skipping.`);
      continue;
    }

    const chunks = chunkText(parsedText);
    console.log(`Ingesting ${fileName}: ${chunks.length} chunks...`);

    await prisma.documentChunk.deleteMany({
      where: { schoolId: school.id, fileName },
    });

    const batchSize = 50;
    for (let i = 0; i < chunks.length; i += batchSize) {
      const slice = chunks.slice(i, i + batchSize);
      const rows = await Promise.all(
        slice.map(async (content, idx) => ({
          schoolId: school.id,
          fileName,
          pageNumber: Math.floor(((i + idx) / chunks.length) * numpages) + 1,
          content,
          embedding: await embedText(content, geminiKey),
        })),
      );
      await prisma.documentChunk.createMany({ data: rows });
    }
  }

  console.log('PDF ingestion complete.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
