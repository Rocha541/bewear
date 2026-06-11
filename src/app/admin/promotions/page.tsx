import { AdminNotice } from "@/app/admin/_components/admin-notice";
import { SubmitButton } from "@/app/admin/_components/submit-button";
import { formatCentsToBRL } from "@/components/helpers/money";
import { Input } from "@/components/ui/input";
import {
  removePromotion,
  setPromotion,
} from "@/server/actions/admin-catalog";
import { listAdminProducts } from "@/server/repositories/product-repository";
import { listAdminPromotions } from "@/server/repositories/promotion-repository";

const labelClass = "text-xs font-semibold text-black/60";

function inputDateValue(value: Date | null) {
  if (!value) {
    return "";
  }

  return value.toISOString().slice(0, 16);
}

export default async function AdminPromotionsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ status }, products, promotions] = await Promise.all([
    searchParams,
    listAdminProducts(),
    listAdminPromotions(),
  ]);
  const variants = products.flatMap((product) =>
    product.variants.map((variant) => ({
      ...variant,
      label: `${product.name} · ${variant.name}`,
    })),
  );

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-[#006241] uppercase">
          Promocoes
        </p>
        <h1 className="mt-1 text-3xl font-semibold">Gerenciar promocoes</h1>
      </header>

      <AdminNotice status={status} />

      <section className="rounded-lg border border-black/10 bg-white p-5">
        <h2 className="text-lg font-semibold">Nova promocao</h2>
        <form action={setPromotion} className="mt-5 grid gap-4 md:grid-cols-2">
          <input type="hidden" name="redirectTo" value="/admin/promotions" />
          <label className="grid gap-2 md:col-span-2">
            <span className={labelClass}>Variante</span>
            <select
              name="variantId"
              required
              className="min-h-11 rounded-xl border border-input bg-white px-4 text-sm"
            >
              <option value="">Selecione</option>
              {variants.map((variant) => (
                <option key={variant.id} value={variant.id}>
                  {variant.label} · preco base{" "}
                  {formatCentsToBRL(variant.priceInCents)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Preco promocional em centavos</span>
            <Input name="salePriceInCents" type="number" min={1} required />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Selo</span>
            <Input name="badge" placeholder="Oferta" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Inicio</span>
            <Input name="startsAt" type="datetime-local" />
          </label>
          <label className="grid gap-2">
            <span className={labelClass}>Fim</span>
            <Input name="endsAt" type="datetime-local" />
          </label>
          <label className="flex gap-3 text-sm font-semibold">
            <input name="isActive" type="checkbox" defaultChecked />
            Ativa
          </label>
          <div className="md:col-span-2">
            <SubmitButton>Criar promocao</SubmitButton>
          </div>
        </form>
      </section>

      <section className="grid gap-3">
        {promotions.map((promotion) => (
          <div
            key={promotion.id}
            className="grid gap-4 rounded-lg border border-black/10 bg-white p-4 lg:grid-cols-[1fr_auto]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold">
                  {promotion.variant.product.name} · {promotion.variant.name}
                </h2>
                <span className="rounded-full bg-[#edebe9] px-3 py-1 text-xs font-semibold text-black/60">
                  {promotion.badge || "Promo"}
                </span>
                {!promotion.isActive || promotion.deletedAt ? (
                  <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                    Inativa
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-black/60">
                {formatCentsToBRL(promotion.salePriceInCents)} ·{" "}
                {inputDateValue(promotion.startsAt) || "sem inicio"} ate{" "}
                {inputDateValue(promotion.endsAt) || "sem fim"}
              </p>
            </div>
            {!promotion.deletedAt && (
              <form action={removePromotion} className="flex items-center">
                <input
                  type="hidden"
                  name="promotionId"
                  value={promotion.id}
                />
                <input
                  type="hidden"
                  name="redirectTo"
                  value="/admin/promotions"
                />
                <SubmitButton variant="destructive" pendingLabel="Removendo...">
                  Remover
                </SubmitButton>
              </form>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}

