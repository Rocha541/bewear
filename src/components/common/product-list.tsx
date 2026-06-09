"use client";

import { productTable, productVariantTable } from "@/db/schema";

import ProductItem from "./product-item";

interface ProductListProps {
  title: string;
  products: (typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  })[];
}

const badgeForTitle = (title: string) => {
  const normalizedTitle = title.toLowerCase();

  if (normalizedTitle.includes("novo")) {
    return "Novo";
  }

  if (normalizedTitle.includes("vendido")) {
    return "Mais vendido";
  }

  return "Premium";
};

const ProductList = ({ title, products }: ProductListProps) => {
  return (
    <section className="mx-auto w-full max-w-6xl space-y-5 px-5 md:px-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#006241] uppercase">
            Curadoria BEWEAR
          </p>
          <h3 className="text-foreground mt-1 text-2xl font-semibold">
            {title}
          </h3>
        </div>
        <span className="hidden rounded-full border border-[#cba258] px-3 py-1 text-xs font-semibold text-[#8b6a22] sm:inline-flex">
          Selecao premium
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            badge={badgeForTitle(title)}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
