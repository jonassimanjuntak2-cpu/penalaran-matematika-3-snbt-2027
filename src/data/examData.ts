import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { STIMULUS_GROUPS } from './stimuli';
import type { QuestionItem, StimulusGroup } from '../types/exam';

export const ALL_QUESTIONS: QuestionItem[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2].sort(
  (a, b) => a.id - b.id
);

export { STIMULUS_GROUPS };

export function getQuestionsForGroup(groupId: string): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.groupId === groupId).sort((a, b) => a.id - b.id);
}

export function getGroupById(groupId: string): StimulusGroup | undefined {
  return STIMULUS_GROUPS.find((g) => g.id === groupId);
}

export const STORAGE_KEY = 'pm_gacor_mr_jonas_3_progress_v1';
export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
