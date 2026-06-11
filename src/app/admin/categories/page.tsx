import { AdminNotice } from "@/app/admin/_components/admin-notice";
import { SubmitButton } from "@/app/admin/_components/submit-button";
import { Input } from "@/components/ui/input";
import {
  createCategory,
  updateCategory,
} from "@/server/actions/admin-catalog";
import { listAdminCategories } from "@/server/repositories/category-repository";

const labelClass = "text-xs font-semibold text-black/60";

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ status }, categories] = await Promise.all([
    searchParams,
    listAdminCategories(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-[#006241] uppercase">
          Categorias
        </p>
        <h1 className="mt-1 text-3xl font-semibold">Gerenciar categorias</h1>
      </header>

      <AdminNotice status={status} />

      <section className="rounded-lg border border-black/10 bg-white p-5">
        <h2 className="text-lg font-semibold">Nova categoria</h2>
        <form action={createCategory} className="mt-5 grid gap-4 md:grid-cols-3">
          <input type="hidden" name="redirectTo" value="/admin/categories" />
          <label className="grid gap-2">
            <span className={labelClass}>Nome</span>
            <Input name="name" required placeholder="Camisetas" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Slug</span>
            <Input name="slug" placeholder="camisetas" />
          </label>
          <label className="flex items-end gap-3 pb-3 text-sm font-semibold">
            <input name="isActive" type="checkbox" defaultChecked />
            Ativa
          </label>
          <div className="md:col-span-3">
            <SubmitButton>Criar categoria</SubmitButton>
          </div>
        </form>
      </section>

      <section className="grid gap-3">
        {categories.map((category) => (
          <form
            key={category.id}
            action={updateCategory}
            className="grid gap-3 rounded-lg border border-black/10 bg-white p-4 md:grid-cols-[1fr_1fr_auto_auto]"
          >
            <input type="hidden" name="id" value={category.id} />
            <input type="hidden" name="redirectTo" value="/admin/categories" />
            <label className="grid gap-2">
              <span className={labelClass}>Nome</span>
              <Input name="name" defaultValue={category.name} required />
            </label>
            <label className="grid gap-2">
              <span className={labelClass}>Slug</span>
              <Input name="slug" defaultValue={category.slug} required />
            </label>
            <label className="flex items-end gap-3 pb-3 text-sm font-semibold">
              <input
                name="isActive"
                type="checkbox"
                defaultChecked={category.isActive && !category.deletedAt}
              />
              Ativa
            </label>
            <div className="flex items-end">
              <SubmitButton variant="outline">Salvar</SubmitButton>
            </div>
          </form>
        ))}
      </section>
    </div>
  );
}

