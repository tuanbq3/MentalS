import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { SafetyState } from '@prisma/client';
import { NextStepAction } from '../../safety/safety.service';

export class ChatTurnDto {
  @IsEnum(['user', 'assistant'])
  role!: 'user' | 'assistant';

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  content!: string;
}

export class ChatRequestDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  message!: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @ValidateNested({ each: true })
  @Type(() => ChatTurnDto)
  history?: ChatTurnDto[];
}

export interface KnowledgeReference {
  documentTitle: string;
  page?: number;
  section?: string;
}

export interface ChatResponseDto {
  message: string;
  safetyState: SafetyState;
  knowledgeReferences: KnowledgeReference[];
  nextStep: NextStepAction;
}
