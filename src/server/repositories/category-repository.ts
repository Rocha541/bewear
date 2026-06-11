import { asc, eq, isNull } from "drizzle-orm";

import { db } from "@/db";
import { categoryTable } from "@/db/schema";

export type CategoryRecord = typeof categoryTable.$inferSelect;

export async function listAdminCategories() {
  return db.query.categoryTable.findMany({
    orderBy: (category, { asc }) => [asc(category.name)],
  });
}

export async function listPublicCategories() {
  return db
    .select()
    .from(categoryTable)
    .where(isNull(categoryTable.deletedAt))
    .orderBy(asc(categoryTable.name));
}

export async function findCategoryBySlug(slug: string) {
  return db.query.categoryTable.findFirst({
    where: eq(categoryTable.slug, slug),
  });
}

