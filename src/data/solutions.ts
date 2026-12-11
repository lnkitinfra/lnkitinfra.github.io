import { SOLUTIONS_PART_1 } from './solutionsDataPart1';
import { SOLUTIONS_PART_2 } from './solutionsDataPart2';
import type { SolutionService } from './solutionTypes';

export type { SolutionService, SolutionLayoutVariant } from './solutionTypes';

export const ALL_SOLUTIONS: SolutionService[] = [...SOLUTIONS_PART_1, ...SOLUTIONS_PART_2];

export function getSolutionBySlug(slug: string): SolutionService | undefined {
  return ALL_SOLUTIONS.find((s) => s.slug === slug);
}
