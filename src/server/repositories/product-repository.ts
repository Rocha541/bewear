import { eq } from "drizzle-orm";

import { db } from "@/db";
import {
  categoryTable,
  productTable,
  productVariantStockTable,
  productVariantTable,
  promotionTable,
} from "@/db/schema";
import { getActivePromotion, PromotionRecord } from "@/server/utils/pricing";

export type VariantWithCommerce = typeof productVariantTable.$inferSelect & {
  stock: (typeof productVariantStockTable.$inferSelect)[];
  promotions: PromotionRecord[];
  effectivePriceInCents: number;
  compareAtPriceInCents: number | null;
  promotionBadge: string | null;
  isOnPromotion: boolean;
  totalStock: number;
};

export type ProductWithCommerce = typeof productTable.$inferSelect & {
  category: typeof categoryTable.$inferSelect | null;
  variants: VariantWithCommerce[];
};

function decorateVariant(
  variant: typeof productVariantTable.$inferSelect & {
    stock?: (typeof productVariantStockTable.$inferSelect)[];
    promotions?: (typeof promotionTable.$inferSelect)[];
  },
): VariantWithCommerce {
  const activePromotion = getActivePromotion(variant.promotions ?? []);
  const stock = variant.stock ?? [];

  return {
    ...variant,
    stock,
    promotions: variant.promotions ?? [],
    effectivePriceInCents:
      activePromotion?.salePriceInCents ?? variant.priceInCents,
    compareAtPriceInCents: activePromotion ? variant.priceInCents : null,
    promotionBadge: activePromotion?.badge ?? null,
    isOnPromotion: Boolean(activePromotion),
    totalStock: stock.reduce((sum, item) => sum + item.stock, 0),
  };
}

function decorateProduct(
  product: typeof productTable.$inferSelect & {
    category: typeof categoryTable.$inferSelect | null;
    variants: (typeof productVariantTable.$inferSelect & {
      stock?: (typeof productVariantStockTable.$inferSelect)[];
      promotions?: (typeof promotionTable.$inferSelect)[];
    })[];
  },
): ProductWithCommerce {
  return {
    ...product,
    variants: product.variants.map(decorateVariant),
  };
}

function isVisibleProduct(product: ProductWithCommerce) {
  return (
    product.isActive &&
    !product.deletedAt &&
    product.category?.isActive &&
    !product.category?.deletedAt &&
    product.variants.some((variant) => variant.isActive && !variant.deletedAt)
  );
}

function visibleVariants(product: ProductWithCommerce) {
  return {
    ...product,
    variants: product.variants.filter(
      (variant) => variant.isActive && !variant.deletedAt,
    ),
  };
}

export async function listAdminProducts() {
  const products = await db.query.productTable.findMany({
    with: {
      category: true,
      variants: {
        orderBy: (variants, { asc }) => [
          asc(variants.createdAt),
          asc(variants.id),
        ],
        with: {
          promotions: true,
          stock: true,
        },
      },
    },
    orderBy: (product, { asc }) => [asc(product.name)],
  });

  return products.map(decorateProduct);
}

export async function listPublicProducts() {
  const products = await listAdminProducts();

  return products.filter(isVisibleProduct).map(visibleVariants);
}

export async function listFeaturedProducts() {
  const products = await listPublicProducts();

  return products.filter((product) => product.isFeatured);
}

export async function listPublicProductsByCategory(categoryId: string) {
  const products = await listPublicProducts();

  return products.filter((product) => product.categoryId === categoryId);
}

export async function findAdminProductById(id: string) {
  const product = await db.query.productTable.findFirst({
    where: eq(productTable.id, id),
    with: {
      category: true,
      variants: {
        orderBy: (variants, { asc }) => [
          asc(variants.createdAt),
          asc(variants.id),
        ],
        with: {
          promotions: true,
          stock: true,
        },
      },
    },
  });

  return product ? decorateProduct(product) : null;
}

export async function findPublicVariantBySlug(slug: string) {
  const variant = await db.query.productVariantTable.findFirst({
    where: eq(productVariantTable.slug, slug),
    with: {
      stock: true,
      promotions: true,
      product: {
        with: {
          category: true,
          variants: {
            orderBy: (variants, { asc }) => [
              asc(variants.createdAt),
              asc(variants.id),
            ],
            with: {
              stock: true,
              promotions: true,
            },
          },
        },
      },
    },
  });

  if (!variant || !variant.isActive || variant.deletedAt) {
    return null;
  }

  const product = decorateProduct(variant.product);

  if (!isVisibleProduct(product)) {
    return null;
  }

  return {
    ...decorateVariant(variant),
    product: visibleVariants(product),
  };
}

