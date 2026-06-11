const messages: Record<string, string> = {
  "category-created": "Categoria criada.",
  "category-updated": "Categoria atualizada.",
  "product-created": "Produto criado.",
  "product-updated": "Produto atualizado.",
  "product-archived": "Produto arquivado.",
  "variant-created": "Variante criada.",
  "variant-updated": "Variante atualizada.",
  "stock-updated": "Estoque atualizado.",
  "promotion-created": "Promocao criada.",
  "promotion-removed": "Promocao removida.",
};

export function AdminNotice({ status }: { status?: string }) {
  if (!status || !messages[status]) {
    return null;
  }

  return (
    <div className="rounded-lg border border-[#d4e9e2] bg-[#f1f8f5] px-4 py-3 text-sm font-semibold text-[#006241]">
      {messages[status]}
    </div>
  );
}

