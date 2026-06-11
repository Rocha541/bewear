import { listAdminCategories } from "@/server/repositories/category-repository";
import { listInventoryRows } from "@/server/repositories/inventory-repository";
import { listAdminProducts } from "@/server/repositories/product-repository";
import { listAdminPromotions } from "@/server/repositories/promotion-repository";

export async function getAdminDashboardStats() {
  const [categories, products, promotions, inventory] = await Promise.all([
    listAdminCategories(),
    listAdminProducts(),
    listAdminPromotions(),
    listInventoryRows(),
  ]);

  return {
    categories: categories.length,
    activeCategories: categories.filter((category) => category.isActive).length,
    products: products.length,
    activeProducts: products.filter((product) => product.isActive).length,
    variants: products.reduce(
      (total, product) => total + product.variants.length,
      0,
    ),
    activePromotions: promotions.filter(
      (promotion) => promotion.isActive && !promotion.deletedAt,
    ).length,
    totalStock: inventory.reduce((total, item) => total + item.stock, 0),
  };
}

