export const DISCOUNT_PERCENT = 20;
export const MAX_DISCOUNT_SPOTS = 10;
export const DISCOUNT_CODE = 'ALTAMAKY20';

export interface ClaimSpotResult {
  claimed: boolean;
  nextRemaining: number;
  code: string;
}

export function claimDiscountSpot(
  remainingSpots: number,
  alreadyClaimed: boolean
): ClaimSpotResult {
  const safeRemaining = Math.max(0, Math.min(MAX_DISCOUNT_SPOTS, remainingSpots));
  if (alreadyClaimed) {
    return {
      claimed: true,
      nextRemaining: safeRemaining,
      code: DISCOUNT_CODE,
    };
  }
  if (safeRemaining <= 0) {
    return {
      claimed: false,
      nextRemaining: 0,
      code: DISCOUNT_CODE,
    };
  }
  return {
    claimed: true,
    nextRemaining: safeRemaining - 1,
    code: DISCOUNT_CODE,
  };
}
