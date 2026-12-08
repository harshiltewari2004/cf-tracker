import { RANK_TIERS } from '@/lib/constants';

// D-PD-2: identity colour only (handle, problem rating). Never on gap or bucket surfaces (D-P9-8).
export const ratingToRankColor = (rating: number | null | undefined) => {
  if (rating == null) return RANK_TIERS[RANK_TIERS.length - 1].color;
  return (RANK_TIERS.find((t) => rating >= t.minRating) ?? RANK_TIERS[RANK_TIERS.length - 1]).color;
};