import { MARKETING_PART_1 } from './marketingDataPart1';
import { MARKETING_PART_2 } from './marketingDataPart2';
import type { MarketingService } from './marketingTypes';

export type { MarketingService } from './marketingTypes';

export const ALL_MARKETING_SERVICES: MarketingService[] = [
  ...MARKETING_PART_1,
  ...MARKETING_PART_2,
];

export function getMarketingServiceBySlug(slug: string): MarketingService | undefined {
  return ALL_MARKETING_SERVICES.find((m) => m.slug === slug);
}
