import {
  findPublicVariantBySlug,
  listPublicProducts,
  listPublicProductsByCategory,
} from "@/server/repositories/product-repository";

export async function getPublicCatalog() {
  return listPublicProducts();
}

export async function getPublicCategoryCatalog(categoryId: string) {
  return listPublicProductsByCategory(categoryId);
}

export async function getPublicProductVariant(slug: string) {
  return findPublicVariantBySlug(slug);
}

