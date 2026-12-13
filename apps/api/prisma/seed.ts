import { PrismaClient, Role, KnowledgeStatus } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const school = await prisma.school.upsert({
    where: { code: 'DEMO-HS-01' },
    update: {},
    create: {
      code: 'DEMO-HS-01',
      name: 'Demo High School 01',
      timezone: 'Asia/Ho_Chi_Minh',
    },
  });

  const passwordHash = await argon2.hash('DemoPass123!');

  const demoUsers: Array<{
    username: string;
    displayName: string;
    role: Role;
    gradeClass?: string;
  }> = [
    { username: 'student1', displayName: 'Demo Student', role: Role.STUDENT, gradeClass: '10A1' },
    { username: 'teacher1', displayName: 'Demo Teacher', role: Role.TEACHER },
    { username: 'counselor1', displayName: 'Demo Counselor', role: Role.COUNSELOR },
    { username: 'principal1', displayName: 'Demo Principal', role: Role.PRINCIPAL },
    { username: 'admin1', displayName: 'Demo Admin', role: Role.ADMIN },
    { username: 'superadmin1', displayName: 'Super Admin', role: Role.SUPER_ADMIN },
  ];

  const createdUsers: Record<string, string> = {};
  for (const u of demoUsers) {
    const user = await prisma.user.upsert({
      where: {
        schoolId_username: {
          schoolId: school.id,
          username: u.username,
        },
      },
      update: {},
      create: {
        schoolId: school.id,
        username: u.username,
        displayName: u.displayName,
        passwordHash,
        role: u.role,
        gradeClass: u.gradeClass,
      },
    });
    createdUsers[u.username] = user.id;
  }

  await prisma.knowledgeArticle.upsert({
    where: {
      schoolId_slug: {
        schoolId: school.id,
        slug: 'managing-exam-stress',
      },
    },
    update: {},
    create: {
      schoolId: school.id,
      title: 'Managing Exam Stress',
      slug: 'managing-exam-stress',
      category: 'Stress & Study',
      summary: 'Practical breathing and time-blocking habits for exam weeks.',
      content:
        'Exam weeks can feel overwhelming. Break study blocks into 25-minute intervals, take short movement breaks, and talk to a trusted adult or school counselor if pressure feels unmanageable.',
      status: KnowledgeStatus.PUBLISHED,
      authorId: createdUsers['admin1'],
      approverId: createdUsers['counselor1'],
      publishedAt: new Date(),
    },
  });

  await prisma.knowledgeArticle.upsert({
    where: {
      schoolId_slug: {
        schoolId: school.id,
        slug: 'draft-sleep-hygiene',
      },
    },
    update: {},
    create: {
      schoolId: school.id,
      title: 'Sleep Hygiene Basics (Draft)',
      slug: 'draft-sleep-hygiene',
      category: 'Sleep',
      summary: 'Draft article awaiting counselor review.',
      content: 'Draft content not yet approved for students.',
      status: KnowledgeStatus.DRAFT,
      authorId: createdUsers['admin1'],
    },
  });

  console.log('Seeded demo school, 5 role users, and 2 knowledge articles.');
  await seedFromDocument(school.id, createdUsers['admin1'], createdUsers['counselor1']);
  console.log('Seeded knowledge articles and assessments from seed_data.json.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

import * as fs from 'fs';
import * as path from 'path';

interface SeedData {
  articles?: Array<{
    id?: string;
    slug: string;
    title: string;
    category?: string;
    category_name?: string;
    summary: string;
    content?: string | string[];
    content_markdown?: string;
  }>;
  knowledge_base?: {
    articles?: Array<{
      id: string;
      slug: string;
      title: string;
      category?: string;
      category_name?: string;
      summary: string;
      content?: string | string[];
    }>;
  };
  knowledge_base_expanded?: {
    articles?: Array<{
      id: string;
      slug: string;
      title: string;
      category?: string;
      category_name?: string;
      summary: string;
      content?: string | string[];
    }>;
  };
  psychological_assessments?: Array<{
    code: string;
    title: string;
    short_description?: string;
    description?: string;
    author?: string;
    question_count?: number;
    purpose?: string;
    instructions?: string;
    options?: Array<{ label: string; score?: number; value?: number }>;
    questions: Array<{
      prompt?: string;
      text?: string;
      question?: string;
      is_high_risk?: boolean;
    }>;
  }>;
  psychological_assessments_advanced?: Array<{
    code: string;
    title: string;
    short_description?: string;
    description?: string;
    instructions?: string;
    options?: Array<{ label: string; score?: number; value?: number }>;
    questions: Array<{
      prompt?: string;
      text?: string;
      question?: string;
      is_high_risk?: boolean;
    }>;
  }>;
  psychological_assessments_extra?: Array<{
    code: string;
    title: string;
    short_description?: string;
    description?: string;
    instructions?: string;
    options?: Array<{ label: string; score?: number; value?: number }>;
    questions: Array<{
      prompt?: string;
      text?: string;
      question?: string;
      is_high_risk?: boolean;
    }>;
  }>;
}

async function seedFromFile(
  fileName: string,
  schoolId: string,
  adminId: string,
  counselorId: string,
) {
  const filePath = path.join(__dirname, '..', 'src', 'document', fileName);
  if (!fs.existsSync(filePath)) return;

  const raw = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(raw) as SeedData;

  const articles = [
    ...(data.articles ?? []),
    ...(data.knowledge_base?.articles ?? []),
    ...(data.knowledge_base_expanded?.articles ?? []),
  ];

  for (const art of articles) {
    const contentText = Array.isArray(art.content)
      ? art.content.join('\n\n')
      : (('content_markdown' in art ? art.content_markdown : undefined) ??
          art.content ??
          art.summary);
    await prisma.knowledgeArticle.upsert({
      where: { schoolId_slug: { schoolId, slug: art.slug } },
      update: {
        title: art.title,
        category: art.category ?? art.category_name ?? 'Tâm lý học đường',
        summary: art.summary,
        content: contentText,
      },
      create: {
        schoolId,
        title: art.title,
        slug: art.slug,
        category: art.category ?? art.category_name ?? 'Tâm lý học đường',
        summary: art.summary,
        content: contentText,
        status: KnowledgeStatus.PUBLISHED,
        authorId: adminId,
        approverId: counselorId,
        publishedAt: new Date(),
      },
    });
  }

  const assessments = [
    ...(data.psychological_assessments ?? []),
    ...(data.psychological_assessments_advanced ?? []),
    ...(data.psychological_assessments_extra ?? []),
  ];

  for (const assm of assessments) {
    const qCount = Number(('question_count' in assm ? assm.question_count : undefined) ?? assm.questions.length);
    const author = String(('author' in assm ? assm.author : undefined) ?? 'Chuẩn hóa học đường');
    const purpose = String(('purpose' in assm ? assm.purpose : undefined) ?? assm.short_description ?? assm.description ?? assm.title);

    const def = await prisma.assessmentDefinition.upsert({
      where: { schoolId_code: { schoolId, code: assm.code } },
      update: {
        title: assm.title,
        description: assm.short_description ?? assm.description ?? assm.title,
        author,
        questionCount: qCount,
        purpose,
      },
      create: {
        schoolId,
        code: assm.code,
        title: assm.title,
        description: assm.short_description ?? assm.description ?? assm.title,
        author,
        questionCount: qCount,
        purpose,
        isActive: true,
      },
    });

    const existingVer = await prisma.assessmentVersion.findUnique({
      where: { definitionId_versionNumber: { definitionId: def.id, versionNumber: 1 } },
    });

    if (!existingVer) {
      const ver = await prisma.assessmentVersion.create({
        data: {
          definitionId: def.id,
          versionNumber: 1,
          language: 'vi',
          instructions: assm.instructions ?? 'Chọn đáp án phù hợp nhất với bạn.',
          isPublished: true,
        },
      });

      const opts = assm.options ?? [
        { label: 'Không đúng', score: 0 },
        { label: 'Thỉnh thoảng', score: 1 },
        { label: 'Thường xuyên', score: 2 },
        { label: 'Rất thường xuyên', score: 3 },
      ];

      for (let i = 0; i < assm.questions.length; i++) {
        const q = assm.questions[i];
        const createdQ = await prisma.assessmentQuestion.create({
          data: {
            versionId: ver.id,
            orderIndex: i + 1,
            prompt: q.prompt ?? q.text ?? q.question ?? 'Câu hỏi đánh giá',
            isHighRisk: Boolean(q.is_high_risk),
          },
        });

        for (let j = 0; j < opts.length; j++) {
          const opt = opts[j];
          await prisma.assessmentOption.create({
            data: {
              questionId: createdQ.id,
              label: opt.label,
              score: opt.score ?? opt.value ?? j,
              orderIndex: j + 1,
            },
          });
        }
      }
    }
  }
}

async function seedFromDocument(schoolId: string, adminId: string, counselorId: string) {
  await seedFromFile('seed_data.json', schoolId, adminId, counselorId);
  await seedFromFile('seed_data2.json', schoolId, adminId, counselorId);
  await seedFromFile('seed_assessments_extra.json', schoolId, adminId, counselorId);
  await seedFromFile('articles_seed_detailed.json', schoolId, adminId, counselorId);
}
