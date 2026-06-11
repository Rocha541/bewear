import { AdminNotice } from "@/app/admin/_components/admin-notice";
import { SubmitButton } from "@/app/admin/_components/submit-button";
import { Input } from "@/components/ui/input";
import { updateInventory } from "@/server/actions/admin-catalog";
import { listInventoryRows } from "@/server/repositories/inventory-repository";

export default async function AdminStockPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ status }, inventory] = await Promise.all([
    searchParams,
    listInventoryRows(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-[#006241] uppercase">
          Estoque
        </p>
        <h1 className="mt-1 text-3xl font-semibold">Estoque por tamanho</h1>
      </header>

      <AdminNotice status={status} />

      <section className="grid gap-3">
        {inventory.map((item) => (
          <form
            key={item.id}
            action={updateInventory}
            className="grid gap-3 rounded-lg border border-black/10 bg-white p-4 md:grid-cols-[1fr_100px_160px_auto]"
          >
            <input type="hidden" name="variantId" value={item.variantId} />
            <input type="hidden" name="size" value={item.size} />
            <input type="hidden" name="redirectTo" value="/admin/stock" />
            <div>
              <p className="font-semibold">
                {item.variant.product.name} · {item.variant.name}
              </p>
              <p className="text-sm text-black/55">Slug: {item.variant.slug}</p>
            </div>
            <div className="flex items-center rounded-lg bg-[#edebe9] px-3 text-sm font-semibold">
              {item.size}
            </div>
            <Input
              name="stock"
              type="number"
              min={0}
              defaultValue={item.stock}
              aria-label={`Estoque ${item.variant.product.name} ${item.size}`}
            />
            <div className="flex items-center">
              <SubmitButton variant="outline">Salvar</SubmitButton>
            </div>
          </form>
        ))}
      </section>
    </div>
  );
}

