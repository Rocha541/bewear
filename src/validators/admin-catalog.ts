import { z } from "zod";

import { validateProductImageUrl } from "@/lib/product-images";

const optionalDate = z.preprocess((value) => {
  if (!value || typeof value !== "string") {
    return null;
  }

  return new Date(value);
}, z.date().nullable());

const priceInCentsSchema = z.coerce
  .number()
  .int()
  .positive("Informe um preco maior que zero.");

const productImageUrlSchema = z
  .string()
  .trim()
  .superRefine((value, context) => {
    const result = validateProductImageUrl(value);

    if (result === "invalid-url") {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Informe uma URL HTTPS valida.",
      });
    }

    if (result === "invalid-domain") {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Use uma URL de imagem de um dominio permitido.",
      });
    }
  });

export const categoryFormSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2, "Informe o nome da categoria."),
  slug: z.string().trim().min(2, "Informe o slug da categoria."),
  isActive: z.boolean().default(true),
  redirectTo: z.string().optional(),
});

export const productFormSchema = z.object({
  id: z.string().uuid().optional(),
  categoryId: z.string().uuid("Selecione uma categoria."),
  name: z.string().trim().min(2, "Informe o nome do produto."),
  slug: z.string().trim().min(2, "Informe o slug do produto."),
  description: z.string().trim().min(8, "Informe uma descricao maior."),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  redirectTo: z.string().optional(),
});

export const createProductFormSchema = z.object({
  categoryId: z.string().uuid("Selecione uma categoria."),
  name: z.string().trim().min(2, "Informe o nome do produto."),
  slug: z.string().trim().min(2, "Informe o slug do produto."),
  description: z.string().trim().min(8, "Informe uma descricao maior."),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  variantName: z.string().trim().min(2, "Informe o nome da variante."),
  variantSlug: z.string().trim().min(2, "Informe o slug da variante."),
  color: z.string().trim().min(2, "Informe a cor."),
  imageUrl: productImageUrlSchema,
  priceInCents: priceInCentsSchema,
  redirectTo: z.string().optional(),
});

export const variantFormSchema = z.object({
  id: z.string().uuid().optional(),
  productId: z.string().uuid("Produto invalido."),
  name: z.string().trim().min(2, "Informe o nome da variante."),
  slug: z.string().trim().min(2, "Informe o slug da variante."),
  color: z.string().trim().min(2, "Informe a cor."),
  imageUrl: z.string().trim().url("Informe uma URL de imagem valida."),
  priceInCents: priceInCentsSchema,
  isActive: z.boolean().default(true),
  redirectTo: z.string().optional(),
});

export const inventoryFormSchema = z.object({
  variantId: z.string().uuid("Variante invalida."),
  size: z.string().trim().min(1, "Informe o tamanho."),
  stock: z.coerce.number().int().min(0, "O estoque nao pode ser negativo."),
  redirectTo: z.string().optional(),
});

export const promotionFormSchema = z.object({
  variantId: z.string().uuid("Variante invalida."),
  salePriceInCents: z.coerce
    .number()
    .int()
    .positive("Informe um preco promocional maior que zero."),
  startsAt: optionalDate,
  endsAt: optionalDate,
  badge: z.string().trim().optional(),
  isActive: z.boolean().default(true),
  redirectTo: z.string().optional(),
});

export const removePromotionFormSchema = z.object({
  promotionId: z.string().uuid("Promocao invalida."),
  redirectTo: z.string().optional(),
});

