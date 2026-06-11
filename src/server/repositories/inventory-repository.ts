import { db } from "@/db";

export async function listInventoryRows() {
  return db.query.productVariantStockTable.findMany({
    with: {
      variant: {
        with: {
          product: true,
        },
      },
    },
    orderBy: (stock, { asc }) => [asc(stock.size)],
  });
}
