"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ZodError } from "zod";

import { db } from "@/db";
import {
  categoryTable,
  productTable,
  productVariantStockTable,
  productVariantTable,
  promotionTable,
} from "@/db/schema";
import { assertAdmin } from "@/server/admin-auth";
import {
  checkboxValue,
  formString,
  redirectTarget,
} from "@/server/utils/form-data";
import { slugify } from "@/server/utils/slug";
import {
  categoryFormSchema,
  createProductFormSchema,
  inventoryFormSchema,
  productFormSchema,
  promotionFormSchema,
  removePromotionFormSchema,
  variantFormSchema,
} from "@/validators/admin-catalog";

const defaultVariantSizes = ["P", "M", "G", "GG", "GGG", "GGGG"];

function revalidateCatalog() {
  revalidatePath("/");
  revalidatePath("/product");
  revalidatePath("/admin");
  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  revalidatePath("/admin/promotions");
  revalidatePath("/admin/stock");
}

function redirectWithStatus(path: string, status: string): never {
  redirect(`${path}?status=${status}`);
}

function getCreateProductValidationStatus(error: ZodError) {
  const hasInvalidImageDomain = error.issues.some(
    (issue) =>
      issue.path[0] === "imageUrl" &&
      issue.message === "Use uma URL de imagem de um dominio permitido.",
  );

  return hasInvalidImageDomain
    ? "product-create-invalid-image-domain"
    : "product-create-invalid-data";
}

function getCreateProductErrorStatus(error: unknown) {
  if (
    typeof error === "object" &&
    error &&
    "code" in error &&
    error.code === "23505"
  ) {
    const constraint =
      "constraint" in error && typeof error.constraint === "string"
        ? error.constraint
        : "";

    if (constraint === "product_slug_unique") {
      return "product-create-duplicate-product-slug";
    }

    if (constraint === "product_variant_slug_unique") {
      return "product-create-duplicate-variant-slug";
    }
  }

  return "product-create-failed";
}

export async function createCategory(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/categories");
  const data = categoryFormSchema.parse({
    name: formString(formData, "name"),
    slug: slugify(formString(formData, "slug") || formString(formData, "name")),
    isActive: checkboxValue(formData, "isActive"),
    redirectTo,
  });

  await db.insert(categoryTable).values({
    name: data.name,
    slug: data.slug,
    isActive: data.isActive,
  });

  revalidateCatalog();
  redirect(`${redirectTo}?status=category-created`);
}

export async function updateCategory(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/categories");
  const data = categoryFormSchema.parse({
    id: formString(formData, "id"),
    name: formString(formData, "name"),
    slug: slugify(formString(formData, "slug") || formString(formData, "name")),
    isActive: checkboxValue(formData, "isActive"),
    redirectTo,
  });

  await db
    .update(categoryTable)
    .set({
      name: data.name,
      slug: data.slug,
      isActive: data.isActive,
      updatedAt: new Date(),
    })
    .where(eq(categoryTable.id, data.id!));

  revalidateCatalog();
  redirect(`${redirectTo}?status=category-updated`);
}

export async function createProduct(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/products");
  const parsed = createProductFormSchema.safeParse({
    categoryId: formString(formData, "categoryId"),
    name: formString(formData, "name"),
    slug: slugify(formString(formData, "slug") || formString(formData, "name")),
    description: formString(formData, "description"),
    isActive: checkboxValue(formData, "isActive"),
    isFeatured: checkboxValue(formData, "isFeatured"),
    variantName: formString(formData, "variantName"),
    variantSlug: slugify(
      formString(formData, "variantSlug") ||
        formString(formData, "variantName"),
    ),
    color: formString(formData, "color"),
    imageUrl: formString(formData, "imageUrl"),
    priceInCents: formString(formData, "priceInCents"),
    redirectTo,
  });

  if (!parsed.success) {
    redirectWithStatus(
      redirectTo,
      getCreateProductValidationStatus(parsed.error),
    );
  }

  const data = parsed.data;

  let productId: string;

  try {
    const result = await db.transaction(async (tx) => {
      const [product] = await tx
        .insert(productTable)
        .values({
          categoryId: data.categoryId,
          name: data.name,
          slug: data.slug,
          description: data.description,
          isActive: data.isActive,
          isFeatured: data.isFeatured,
        })
        .returning({ id: productTable.id });

      const [variant] = await tx
        .insert(productVariantTable)
        .values({
          productId: product.id,
          name: data.variantName,
          slug: data.variantSlug,
          color: data.color,
          imageUrl: data.imageUrl,
          priceInCents: data.priceInCents,
          isActive: data.isActive,
        })
        .returning({ id: productVariantTable.id });

      await tx.insert(productVariantStockTable).values(
        defaultVariantSizes.map((size) => ({
          variantId: variant.id,
          size,
          stock: 0,
        })),
      );

      return product;
    });

    productId = result.id;
  } catch (error) {
    redirectWithStatus(redirectTo, getCreateProductErrorStatus(error));
  }

  revalidateCatalog();
  redirect(`/admin/products/${productId}?status=product-created`);
}

export async function updateProduct(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/products");
  const data = productFormSchema.parse({
    id: formString(formData, "id"),
    categoryId: formString(formData, "categoryId"),
    name: formString(formData, "name"),
    slug: slugify(formString(formData, "slug") || formString(formData, "name")),
    description: formString(formData, "description"),
    isActive: checkboxValue(formData, "isActive"),
    isFeatured: checkboxValue(formData, "isFeatured"),
    redirectTo,
  });

  await db
    .update(productTable)
    .set({
      categoryId: data.categoryId,
      name: data.name,
      slug: data.slug,
      description: data.description,
      isActive: data.isActive,
      isFeatured: data.isFeatured,
      updatedAt: new Date(),
    })
    .where(eq(productTable.id, data.id!));

  revalidateCatalog();
  redirect(`${redirectTo}?status=product-updated`);
}

export async function archiveProduct(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/products");
  const id = formString(formData, "id");

  await db
    .update(productTable)
    .set({
      isActive: false,
      deletedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(productTable.id, id));

  revalidateCatalog();
  redirect(`${redirectTo}?status=product-archived`);
}

export async function createVariant(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/products");
  const data = variantFormSchema.parse({
    productId: formString(formData, "productId"),
    name: formString(formData, "name"),
    slug: slugify(formString(formData, "slug") || formString(formData, "name")),
    color: formString(formData, "color"),
    imageUrl: formString(formData, "imageUrl"),
    priceInCents: formString(formData, "priceInCents"),
    isActive: checkboxValue(formData, "isActive"),
    redirectTo,
  });

  const [variant] = await db
    .insert(productVariantTable)
    .values({
      productId: data.productId,
      name: data.name,
      slug: data.slug,
      color: data.color,
      imageUrl: data.imageUrl,
      priceInCents: data.priceInCents,
      isActive: data.isActive,
    })
    .returning({ id: productVariantTable.id });

  await db.insert(productVariantStockTable).values(
    defaultVariantSizes.map((size) => ({
      variantId: variant.id,
      size,
      stock: 0,
    })),
  );

  revalidateCatalog();
  redirect(`${redirectTo}?status=variant-created`);
}

export async function updateVariant(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/products");
  const data = variantFormSchema.parse({
    id: formString(formData, "id"),
    productId: formString(formData, "productId"),
    name: formString(formData, "name"),
    slug: slugify(formString(formData, "slug") || formString(formData, "name")),
    color: formString(formData, "color"),
    imageUrl: formString(formData, "imageUrl"),
    priceInCents: formString(formData, "priceInCents"),
    isActive: checkboxValue(formData, "isActive"),
    redirectTo,
  });

  await db
    .update(productVariantTable)
    .set({
      name: data.name,
      slug: data.slug,
      color: data.color,
      imageUrl: data.imageUrl,
      priceInCents: data.priceInCents,
      isActive: data.isActive,
      updatedAt: new Date(),
    })
    .where(eq(productVariantTable.id, data.id!));

  revalidateCatalog();
  redirect(`${redirectTo}?status=variant-updated`);
}

export async function updateInventory(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/stock");
  const data = inventoryFormSchema.parse({
    variantId: formString(formData, "variantId"),
    size: formString(formData, "size"),
    stock: formString(formData, "stock"),
    redirectTo,
  });

  const existing = await db.query.productVariantStockTable.findFirst({
    where: (stock, { and, eq }) =>
      and(eq(stock.variantId, data.variantId), eq(stock.size, data.size)),
  });

  if (existing) {
    await db
      .update(productVariantStockTable)
      .set({ stock: data.stock, updatedAt: new Date() })
      .where(eq(productVariantStockTable.id, existing.id));
  } else {
    await db.insert(productVariantStockTable).values({
      variantId: data.variantId,
      size: data.size,
      stock: data.stock,
    });
  }

  revalidateCatalog();
  redirect(`${redirectTo}?status=stock-updated`);
}

export async function setPromotion(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/promotions");
  const data = promotionFormSchema.parse({
    variantId: formString(formData, "variantId"),
    salePriceInCents: formString(formData, "salePriceInCents"),
    startsAt: formString(formData, "startsAt"),
    endsAt: formString(formData, "endsAt"),
    badge: formString(formData, "badge"),
    isActive: checkboxValue(formData, "isActive"),
    redirectTo,
  });

  await db.insert(promotionTable).values({
    variantId: data.variantId,
    salePriceInCents: data.salePriceInCents,
    startsAt: data.startsAt,
    endsAt: data.endsAt,
    badge: data.badge || null,
    isActive: data.isActive,
  });

  revalidateCatalog();
  redirect(`${redirectTo}?status=promotion-created`);
}

export async function removePromotion(formData: FormData) {
  await assertAdmin();
  const redirectTo = redirectTarget(formData, "/admin/promotions");
  const data = removePromotionFormSchema.parse({
    promotionId: formString(formData, "promotionId"),
    redirectTo,
  });

  await db
    .update(promotionTable)
    .set({
      isActive: false,
      deletedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(promotionTable.id, data.promotionId));

  revalidateCatalog();
  redirect(`${redirectTo}?status=promotion-removed`);
}

