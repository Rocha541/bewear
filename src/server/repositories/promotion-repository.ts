import { db } from "@/db";

export async function listAdminPromotions() {
  return db.query.promotionTable.findMany({
    with: {
      variant: {
        with: {
          product: true,
        },
      },
    },
    orderBy: (promotion, { desc }) => [desc(promotion.createdAt)],
  });
}

export async function listRecentPromotions(limit = 8) {
  return db.query.promotionTable.findMany({
    with: {
      variant: {
        with: {
          product: true,
        },
      },
    },
    orderBy: (promotion, { desc }) => [desc(promotion.createdAt)],
    limit,
  });
}
