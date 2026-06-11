import Link from "next/link";

import { getAdminDashboardStats } from "@/server/use-cases/admin-dashboard";

const cards = [
  { key: "activeProducts", label: "Produtos ativos" },
  { key: "activeCategories", label: "Categorias ativas" },
  { key: "variants", label: "Variantes" },
  { key: "activePromotions", label: "Promocoes ativas" },
  { key: "totalStock", label: "Unidades em estoque" },
] as const;

export default async function AdminPage() {
  const stats = await getAdminDashboardStats();

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#006241] uppercase">
            Painel administrativo
          </p>
          <h1 className="mt-1 text-3xl font-semibold md:text-4xl">
            Operacao do catalogo
          </h1>
        </div>
        <Link
          href="/admin/products"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#006241] px-5 text-sm font-semibold text-white"
        >
          Gerenciar produtos
        </Link>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <div
            key={card.key}
            className="rounded-lg border border-black/10 bg-white p-5"
          >
            <p className="text-sm font-medium text-black/55">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold">{stats[card.key]}</p>
          </div>
        ))}
      </section>

      <section className="rounded-lg border border-black/10 bg-white p-5">
        <h2 className="text-lg font-semibold">Proximas frentes</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <Link className="rounded-lg bg-[#f6f6f4] p-4 font-semibold" href="/admin/categories">
            Organizar categorias
          </Link>
          <Link className="rounded-lg bg-[#f6f6f4] p-4 font-semibold" href="/admin/promotions">
            Criar promocoes
          </Link>
          <Link className="rounded-lg bg-[#f6f6f4] p-4 font-semibold" href="/admin/stock">
            Revisar estoque
          </Link>
        </div>
      </section>
    </div>
  );
}

