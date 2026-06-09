import Footer from "@/components/common/footer";
import { Header } from "@/components/common/header";
import ProductItem from "@/components/common/product-item";
import { db } from "@/db";

const ProductsPage = async () => {
  const products = await db.query.productTable.findMany({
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
            Loja BEWEAR
          </p>
          <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-[#006241] md:text-5xl">
                Todos os produtos
              </h1>
              <p className="text-muted-foreground mt-3 max-w-xl text-sm leading-6">
                Explore a curadoria completa com cards limpos, badges e acoes
                rapidas para navegar pela colecao.
              </p>
            </div>
            <div className="rounded-full border border-[#cba258] px-4 py-2 text-xs font-semibold text-[#8b6a22]">
              {products.length} itens
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductItem key={product.id} product={product} badge="Premium" />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProductsPage;
