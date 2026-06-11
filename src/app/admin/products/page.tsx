import Link from "next/link";

import { AdminImagePreview } from "@/app/admin/_components/admin-image-preview";
import { AdminNotice } from "@/app/admin/_components/admin-notice";
import { ArchiveButton } from "@/app/admin/_components/archive-button";
import { SubmitButton } from "@/app/admin/_components/submit-button";
import { formatCentsToBRL } from "@/components/helpers/money";
import { Input } from "@/components/ui/input";
import {
  archiveProduct,
  createProduct,
} from "@/server/actions/admin-catalog";
import { listAdminCategories } from "@/server/repositories/category-repository";
import { listAdminProducts } from "@/server/repositories/product-repository";

const labelClass = "text-xs font-semibold text-black/60";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ status }, products, categories] = await Promise.all([
    searchParams,
    listAdminProducts(),
    listAdminCategories(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-[#006241] uppercase">
          Produtos
        </p>
        <h1 className="mt-1 text-3xl font-semibold">Gerenciar produtos</h1>
      </header>

      <AdminNotice status={status} />

      <section className="rounded-lg border border-black/10 bg-white p-5">
        <h2 className="text-lg font-semibold">Novo produto</h2>
        <form action={createProduct} className="mt-5 grid gap-4 md:grid-cols-2">
          <input type="hidden" name="redirectTo" value="/admin/products" />
          <label className="grid gap-2">
            <span className={labelClass}>Nome</span>
            <Input name="name" required placeholder="Camiseta Run" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Slug</span>
            <Input name="slug" placeholder="camiseta-run" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Categoria</span>
            <select
              name="categoryId"
              required
              className="min-h-11 rounded-xl border border-input bg-white px-4 text-sm"
            >
              <option value="">Selecione</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end gap-6 pb-3">
            <label className="flex gap-3 text-sm font-semibold">
              <input name="isActive" type="checkbox" defaultChecked />
              Ativo
            </label>
            <label className="flex gap-3 text-sm font-semibold">
              <input name="isFeatured" type="checkbox" />
              Destaque
            </label>
          </div>
          <label className="grid gap-2 md:col-span-2">
            <span className={labelClass}>Descricao</span>
            <textarea
              name="description"
              required
              className="min-h-28 rounded-xl border border-input bg-white px-4 py-3 text-sm"
              placeholder="Descricao comercial do produto"
            />
          </label>
          <div className="md:col-span-2">
            <p className="text-sm font-semibold text-black">
              Variante inicial
            </p>
            <p className="mt-1 text-sm text-black/60">
              O produto sera criado junto com a primeira variante e imagem.
            </p>
          </div>
          <label className="grid gap-2">
            <span className={labelClass}>Nome da variante</span>
            <Input name="variantName" required placeholder="Preta" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Slug da variante</span>
            <Input name="variantSlug" placeholder="camiseta-run-preta" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Cor</span>
            <Input name="color" required placeholder="Preta" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Preco em centavos</span>
            <Input name="priceInCents" type="number" min={1} required />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className={labelClass}>URL da imagem</span>
            <Input name="imageUrl" type="url" required />
          </label>
          <div className="md:col-span-2">
            <SubmitButton>Criar produto</SubmitButton>
          </div>
        </form>
      </section>

      <section className="grid gap-3">
        {products.map((product) => {
          const firstVariant = product.variants[0];

          return (
            <div
              key={product.id}
              className="grid gap-4 rounded-lg border border-black/10 bg-white p-4 lg:grid-cols-[104px_1fr_auto]"
            >
              <AdminImagePreview
                src={firstVariant?.imageUrl}
                alt={firstVariant?.name ?? product.name}
                className="size-[104px]"
                sizes="104px"
              />

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <span className="rounded-full bg-[#edebe9] px-3 py-1 text-xs font-semibold text-black/60">
                    {product.category?.name ?? "Sem categoria"}
                  </span>
                  {!product.isActive || product.deletedAt ? (
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                      Inativo
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-black/60">
                  {product.description}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#006241]">
                  {product.variants.length} variantes
                  {firstVariant
                    ? ` · a partir de ${formatCentsToBRL(
                        firstVariant.effectivePriceInCents,
                      )}`
                    : " · sem variante"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-[#006241] px-4 text-sm font-semibold text-[#006241]"
                >
                  Editar
                </Link>
                {!product.deletedAt && (
                  <form action={archiveProduct}>
                    <input type="hidden" name="id" value={product.id} />
                    <input
                      type="hidden"
                      name="redirectTo"
                      value="/admin/products"
                    />
                    <ArchiveButton />
                  </form>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

