import "dotenv/config";

import assert from "node:assert/strict";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { productTable, productVariantStockTable, productVariantTable } from "@/db/schema";
import { listPublicCategories } from "@/server/repositories/category-repository";
import {
  findPublicVariantBySlug,
  listPublicProducts,
  listPublicProductsByCategory,
} from "@/server/repositories/product-repository";
import { createProductFormSchema } from "@/validators/admin-catalog";

const defaultSizes = ["P", "M", "G", "GG", "GGG", "GGGG"];
const validImageUrl =
  "https://d4lgxe9bm8juw.cloudfront.net/products/Camisetas/2/83ab03e1_6383_450b_b203_3509a00fdaf7.jpg";
const keepProduct = process.env.KEEP_PRODUCT === "1";

async function main() {
  const categories = await listPublicCategories();
  const category = categories.find(
    (item) => item.isActive && !item.deletedAt,
  );

  assert(category, "Nenhuma categoria publica ativa encontrada.");

  const uniqueSuffix = Date.now().toString();
  const productSlug = `teste-catalogo-${uniqueSuffix}`;
  const variantSlug = `${productSlug}-preta`;

  const invalidDomainResult = createProductFormSchema.safeParse({
    categoryId: category.id,
    name: "Teste Catalogo",
    slug: productSlug,
    description: "Produto temporario para validar o fluxo do catalogo.",
    isActive: true,
    isFeatured: false,
    variantName: "Preta",
    variantSlug,
    color: "Preta",
    imageUrl: "https://example.com/imagem-nao-permitida.jpg",
    priceInCents: 12999,
  });

  assert(
    !invalidDomainResult.success,
    "A validacao aceitou um dominio de imagem nao permitido.",
  );

  const validPayload = createProductFormSchema.parse({
    categoryId: category.id,
    name: `Teste Catalogo ${uniqueSuffix}`,
    slug: productSlug,
    description: "Produto temporario para validar o fluxo do catalogo.",
    isActive: true,
    isFeatured: false,
    variantName: "Preta",
    variantSlug,
    color: "Preta",
    imageUrl: validImageUrl,
    priceInCents: 12999,
  });

  let productId: string | null = null;
  let variantId: string | null = null;

  try {
    const inserted = await db.transaction(async (tx) => {
      const [product] = await tx
        .insert(productTable)
        .values({
          categoryId: validPayload.categoryId,
          name: validPayload.name,
          slug: validPayload.slug,
          description: validPayload.description,
          isActive: validPayload.isActive,
          isFeatured: validPayload.isFeatured,
        })
        .returning({ id: productTable.id });

      const [variant] = await tx
        .insert(productVariantTable)
        .values({
          productId: product.id,
          name: validPayload.variantName,
          slug: validPayload.variantSlug,
          color: validPayload.color,
          imageUrl: validPayload.imageUrl,
          priceInCents: validPayload.priceInCents,
          isActive: validPayload.isActive,
        })
        .returning({ id: productVariantTable.id });

      await tx.insert(productVariantStockTable).values(
        defaultSizes.map((size) => ({
          variantId: variant.id,
          size,
          stock: 0,
        })),
      );

      return { productId: product.id, variantId: variant.id };
    });

    productId = inserted.productId;
    variantId = inserted.variantId;

    const publicProducts = await listPublicProducts();
    const createdProduct = publicProducts.find(
      (product) => product.id === productId,
    );

    assert(createdProduct, "O produto criado nao apareceu no catalogo publico.");
    assert.equal(
      createdProduct.variants[0]?.slug,
      variantSlug,
      "A variante inicial nao ficou como entrada publica esperada.",
    );

    const categoryProducts = await listPublicProductsByCategory(category.id);
    assert(
      categoryProducts.some((product) => product.id === productId),
      "O produto criado nao apareceu no catalogo publico da categoria.",
    );

    const publicVariant = await findPublicVariantBySlug(variantSlug);
    assert(publicVariant, "A rota publica da variante inicial nao foi encontrada.");
    assert.equal(
      publicVariant.product.id,
      productId,
      "A rota publica da variante inicial abriu um produto diferente.",
    );
    assert(
      publicVariant.product.variants.some((variant) => variant.id === variantId),
      "A variante inicial nao apareceu entre as variantes visiveis do produto.",
    );

    console.log(
      JSON.stringify(
        {
          ok: true,
          keepProduct,
          productId,
          productSlug,
          variantSlug,
          categorySlug: category.slug,
        },
        null,
        2,
      ),
    );
  } finally {
    if (productId && !keepProduct) {
      await db.delete(productTable).where(eq(productTable.id, productId));
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
