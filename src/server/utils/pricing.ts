import { promotionTable } from "@/db/schema";

export type PromotionRecord = typeof promotionTable.$inferSelect;

export function getActivePromotion(
  promotions: PromotionRecord[] = [],
  now = new Date(),
) {
  return (
    promotions.find((promotion) => {
      if (!promotion.isActive || promotion.deletedAt) {
        return false;
      }

      if (promotion.startsAt && promotion.startsAt > now) {
        return false;
      }

      if (promotion.endsAt && promotion.endsAt < now) {
        return false;
      }

      return true;
    }) ?? null
  );
}

