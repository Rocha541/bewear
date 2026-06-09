import { eq } from "drizzle-orm";
import {
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { formatCentsToBRL } from "@/components/helpers/money";
import { Button } from "@/components/ui/button";
import { db } from "@/db";
import { productTable, productVariantTable } from "@/db/schema";

import VariantSelector from "../components/variantSelector";

interface ProductVariantProps {
  params: Promise<{ slug: string }>;
}

const ProductvariantPage = async ({ params }: ProductVariantProps) => {
  const { slug } = await params;
  const productVariant = await db.query.productVariantTable.findFirst({
    where: eq(productVariantTable.slug, slug),
    with: {
      product: {
        with: {
          variants: {
            orderBy: (variants, { asc }) => [
              asc(variants.createdAt),
              asc(variants.id),
            ],
          },
        },
      },
    },
  });

  if (!productVariant) {
    return notFound();
  }

  const likelyProducts = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, productVariant.product.categoryId),
    with: {
      variants: {
        orderBy: (variants, { asc }) => [
          asc(variants.createdAt),
          asc(variants.id),
        ],
      },
    },
  });
  const visibleVariants = productVariant.product.variants.slice(0, 8);
  const relatedProducts = likelyProducts
    .filter((product) => product.id !== productVariant.product.id)
    .filter((product) => product.variants[0])
    .slice(0, 4);
  const sizes = ["P", "M", "G", "GG", "GGG", "GGGG"];

  return (
    <>
      <Header />
      <main className="bg-white pb-8">
        <section className="mx-auto grid w-full max-w-[1440px] gap-9 px-5 py-8 lg:grid-cols-[minmax(0,820px)_minmax(360px,1fr)] lg:px-11">
          <div className="flex flex-col gap-5 md:flex-row">
            <div className="order-2 flex gap-3 overflow-x-auto pb-1 md:order-1 md:w-[60px] md:flex-col md:overflow-visible">
              {visibleVariants.map((variant) => (
                <Link
                  key={variant.id}
                  href={`/product/${variant.slug}`}
                  aria-label={`Selecionar cor ${variant.color}`}
                  className="relative size-[60px] shrink-0 overflow-hidden rounded-[24px] bg-[#eff1f3] ring-1 ring-[#f1f1f1] transition-all active:scale-95"
                >
                  <Image
                    src={variant.imageUrl}
                    alt={variant.name}
                    fill
                    sizes="60px"
                    className="object-cover"
                  />
                </Link>
              ))}
            </div>

            <div className="relative order-1 aspect-square min-h-[320px] flex-1 overflow-hidden rounded-[24px] bg-[#eff1f3] md:order-2 lg:min-h-[700px]">
              <Image
                src={productVariant.imageUrl}
                alt={productVariant.name}
                fill
                sizes="(max-width: 768px) 100vw, 700px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <aside className="flex flex-col gap-9 lg:pt-0">
            <div className="space-y-3">
              <h1 className="text-3xl leading-tight font-semibold text-black md:text-[32px]">
                {productVariant.product.name}
              </h1>
              <p className="text-base font-medium text-[#656565]">
                {productVariant.name}
              </p>
            </div>

            <p className="text-xl font-semibold text-black">
              {formatCentsToBRL(productVariant.priceInCents)}
            </p>

            <VariantSelector
              selectedVariantSlug={productVariant.slug}
              variants={productVariant.product.variants.slice(0, 3)}
            />

            <div className="space-y-5">
              <p className="text-base font-medium text-black">
                Selecionar tamanho
              </p>
              <div className="grid grid-cols-3 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="flex min-h-16 items-center justify-center rounded-[24px] border border-[#f1f1f1] bg-white text-base font-medium text-black transition-colors active:border-black"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-base font-medium text-black">Quantidade</p>
              <div className="inline-flex items-center justify-center gap-6 rounded-[24px] border border-[#f1f1f1] px-8 py-4 text-black">
                <button
                  type="button"
                  aria-label="Diminuir quantidade"
                  className="flex size-5 items-center justify-center"
                >
                  <MinusIcon className="size-4" />
                </button>
                <span className="min-w-3 text-center text-base">1</span>
                <button
                  type="button"
                  aria-label="Aumentar quantidade"
                  className="flex size-5 items-center justify-center"
                >
                  <PlusIcon className="size-4" />
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                size="lg"
                variant="outline"
                className="min-h-16 rounded-full border-[#f1f1f1] bg-white px-8 text-base font-semibold text-black hover:bg-white"
              >
                <ShoppingBagIcon className="size-5" />
                Adicionar a sacola
              </Button>
              <Button
                size="lg"
                className="min-h-16 rounded-full border-[#5131e8] bg-[#5131e8] px-8 text-base font-semibold text-white hover:bg-[#4324d8]"
              >
                Comprar agora
              </Button>
            </div>

            <p className="max-w-[540px] text-base leading-6 text-black">
              {productVariant.product.description}
            </p>
          </aside>
        </section>

        <section className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-16 lg:px-11">
          <div className="mb-9 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-black">
              Voce tambem pode gostar
            </h2>
            <Link
              href="/product"
              className="flex items-center gap-1 text-base font-semibold text-black"
            >
              Ver todos
              <ChevronRightIcon className="size-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((product) => {
              const variant = product.variants[0];

              return (
                <Link
                  key={product.id}
                  href={`/product/${variant.slug}`}
                  className="group flex min-w-0 flex-col gap-6"
                >
                  <div className="relative h-[360px] overflow-hidden rounded-[24px] bg-[#eff1f3] md:h-[400px]">
                    <Image
                      src={variant.imageUrl}
                      alt={variant.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="space-y-3 text-base leading-tight">
                    <div className="space-y-2">
                      <p className="truncate font-medium text-black">
                        {product.name}
                      </p>
                      <p className="truncate font-medium text-[#656565]">
                        {variant.name}
                      </p>
                    </div>
                    <p className="font-semibold text-black">
                      {formatCentsToBRL(variant.priceInCents)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProductvariantPage;
