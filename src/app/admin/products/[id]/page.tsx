import { notFound } from "next/navigation";

import { AdminImagePreview } from "@/app/admin/_components/admin-image-preview";
import { AdminNotice } from "@/app/admin/_components/admin-notice";
import { SubmitButton } from "@/app/admin/_components/submit-button";
import { formatCentsToBRL } from "@/components/helpers/money";
import { Input } from "@/components/ui/input";
import {
  createVariant,
  updateProduct,
  updateVariant,
} from "@/server/actions/admin-catalog";
import { listAdminCategories } from "@/server/repositories/category-repository";
import { findAdminProductById } from "@/server/repositories/product-repository";

const labelClass = "text-xs font-semibold text-black/60";

export default async function AdminProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ id }, { status }] = await Promise.all([params, searchParams]);
  const [product, categories] = await Promise.all([
    findAdminProductById(id),
    listAdminCategories(),
  ]);

  if (!product) {
    notFound();
  }

  const redirectTo = `/admin/products/${product.id}`;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-[#006241] uppercase">
          Produto
        </p>
        <h1 className="mt-1 text-3xl font-semibold">{product.name}</h1>
      </header>

      <AdminNotice status={status} />

      <section className="rounded-lg border border-black/10 bg-white p-5">
        <h2 className="text-lg font-semibold">Dados do produto</h2>
        <form action={updateProduct} className="mt-5 grid gap-4 md:grid-cols-2">
          <input type="hidden" name="id" value={product.id} />
          <input type="hidden" name="redirectTo" value={redirectTo} />
          <label className="grid gap-2">
            <span className={labelClass}>Nome</span>
            <Input name="name" defaultValue={product.name} required />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Slug</span>
            <Input name="slug" defaultValue={product.slug} required />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Categoria</span>
            <select
              name="categoryId"
              defaultValue={product.categoryId}
              className="min-h-11 rounded-xl border border-input bg-white px-4 text-sm"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end gap-6 pb-3">
            <label className="flex gap-3 text-sm font-semibold">
              <input
                name="isActive"
                type="checkbox"
                defaultChecked={product.isActive && !product.deletedAt}
              />
              Ativo
            </label>
            <label className="flex gap-3 text-sm font-semibold">
              <input
                name="isFeatured"
                type="checkbox"
                defaultChecked={product.isFeatured}
              />
              Destaque
            </label>
          </div>
          <label className="grid gap-2 md:col-span-2">
            <span className={labelClass}>Descricao</span>
            <textarea
              name="description"
              required
              defaultValue={product.description}
              className="min-h-28 rounded-xl border border-input bg-white px-4 py-3 text-sm"
            />
          </label>
          <div className="md:col-span-2">
            <SubmitButton>Salvar produto</SubmitButton>
          </div>
        </form>
      </section>

      <section className="rounded-lg border border-black/10 bg-white p-5">
        <h2 className="text-lg font-semibold">Nova variante</h2>
        <form action={createVariant} className="mt-5 grid gap-4 md:grid-cols-2">
          <input type="hidden" name="productId" value={product.id} />
          <input type="hidden" name="redirectTo" value={redirectTo} />
          <label className="grid gap-2">
            <span className={labelClass}>Nome</span>
            <Input name="name" required placeholder="Preta" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Slug</span>
            <Input name="slug" placeholder={`${product.slug}-preta`} />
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
          <label className="flex gap-3 text-sm font-semibold">
            <input name="isActive" type="checkbox" defaultChecked />
            Ativa
          </label>
          <div className="md:col-span-2">
            <SubmitButton>Criar variante</SubmitButton>
          </div>
        </form>
      </section>

      <section className="grid gap-4">
        <h2 className="text-lg font-semibold">Variantes existentes</h2>
        {product.variants.map((variant) => (
          <form
            key={variant.id}
            action={updateVariant}
            className="grid gap-4 rounded-lg border border-black/10 bg-white p-5 md:grid-cols-2"
          >
            <input type="hidden" name="id" value={variant.id} />
            <input type="hidden" name="productId" value={product.id} />
            <input type="hidden" name="redirectTo" value={redirectTo} />
            <div className="flex items-start gap-4 md:col-span-2">
              <AdminImagePreview
                src={variant.imageUrl}
                alt={variant.name}
                className="size-24 shrink-0"
                sizes="96px"
              />
              <div className="min-w-0">
                <p className="font-semibold">{variant.name}</p>
                <p className="text-sm text-black/55">
                  Preco publico:{" "}
                  {formatCentsToBRL(variant.effectivePriceInCents)}
                  {variant.isOnPromotion ? " · em promocao" : ""}
                </p>
              </div>
            </div>
            <label className="grid gap-2">
              <span className={labelClass}>Nome</span>
              <Input name="name" defaultValue={variant.name} required />
            </label>
            <label className="grid gap-2">
              <span className={labelClass}>Slug</span>
              <Input name="slug" defaultValue={variant.slug} required />
            </label>
            <label className="grid gap-2">
              <span className={labelClass}>Cor</span>
              <Input name="color" defaultValue={variant.color} required />
            </label>
            <label className="grid gap-2">
              <span className={labelClass}>Preco em centavos</span>
              <Input
                name="priceInCents"
                type="number"
                min={1}
                defaultValue={variant.priceInCents}
                required
              />
            </label>
            <label className="grid gap-2 md:col-span-2">
              <span className={labelClass}>URL da imagem</span>
              <Input
                name="imageUrl"
                type="url"
                defaultValue={variant.imageUrl}
                required
              />
            </label>
            <label className="flex gap-3 text-sm font-semibold">
              <input
                name="isActive"
                type="checkbox"
                defaultChecked={variant.isActive && !variant.deletedAt}
              />
              Ativa
            </label>
            <div className="md:col-span-2">
              <SubmitButton variant="outline">Salvar variante</SubmitButton>
            </div>
          </form>
        ))}
      </section>
    </div>
  );
}
