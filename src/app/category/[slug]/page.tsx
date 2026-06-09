import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";

import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import ProductItem from "@/components/common/product-item";
import { db } from "@/db";
import { categoryTable, productTable } from "@/db/schema";

interface categoryPageProps {
  params: Promise<{ slug: string }>;
}

const CategoryPage = async ({ params }: categoryPageProps) => {
  const { slug } = await params;

  const category = await db.query.categoryTable.findFirst({
    where: eq(categoryTable.slug, slug),
  });

  if (!category) {
    return notFound();
  }

  const products = await db.query.productTable.findMany({
    where: eq(productTable.categoryId, category.id),
    with: {
      variants: {
        orderBy: (variants, { asc }) => [
          asc(variants.createdAt),
          asc(variants.id),
        ],
      },
    },
  });

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl space-y-8 px-5 py-8 md:px-10 md:py-12">
        <section className="rounded-xl bg-white p-5 shadow-[var(--fashion-card-shadow)] md:p-8">
          <p className="text-xs font-semibold text-[#006241] uppercase">
            Categoria
          </p>
          <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-[#006241] md:text-5xl">
                {category.name}
              </h1>
              <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-6">
                Uma selecao organizada de pecas para compor looks versateis com
                acabamento premium.
              </p>
            </div>
            <div className="rounded-full border border-[#cba258] px-4 py-2 text-xs font-semibold text-[#8b6a22]">
              {products.length} produtos
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-col gap-3 rounded-xl bg-[#edebe9] p-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm font-semibold text-[#1E3932]">
              Filtros visuais
            </p>
            <div className="flex flex-wrap gap-2">
              {["Novo", "Mais vendido", "Premium", "Oferta"].map((filter) => (
                <span
                  key={filter}
                  className="text-muted-foreground rounded-full bg-white px-3 py-1 text-xs font-semibold shadow-[var(--fashion-card-shadow)]"
                >
                  {filter}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductItem
                key={product.id}
                product={product}
                badge="Premium"
                textContrainerClassName="max-w-full"
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CategoryPage;
