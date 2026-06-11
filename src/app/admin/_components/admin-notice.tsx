const messages: Record<
  string,
  {
    message: string;
    tone: "success" | "error";
  }
> = {
  "category-created": { message: "Categoria criada.", tone: "success" },
  "category-updated": { message: "Categoria atualizada.", tone: "success" },
  "product-created": { message: "Produto criado.", tone: "success" },
  "product-updated": { message: "Produto atualizado.", tone: "success" },
  "product-archived": { message: "Produto arquivado.", tone: "success" },
  "product-create-invalid-image-domain": {
    message: "Use uma URL de imagem de um dominio permitido.",
    tone: "error",
  },
  "product-create-invalid-data": {
    message: "Preencha os dados obrigatorios do produto e da variante inicial.",
    tone: "error",
  },
  "product-create-duplicate-product-slug": {
    message: "Ja existe um produto com esse slug.",
    tone: "error",
  },
  "product-create-duplicate-variant-slug": {
    message: "Ja existe uma variante com esse slug.",
    tone: "error",
  },
  "product-create-failed": {
    message: "Nao foi possivel criar o produto agora.",
    tone: "error",
  },
  "variant-created": { message: "Variante criada.", tone: "success" },
  "variant-updated": { message: "Variante atualizada.", tone: "success" },
  "stock-updated": { message: "Estoque atualizado.", tone: "success" },
  "promotion-created": { message: "Promocao criada.", tone: "success" },
  "promotion-removed": { message: "Promocao removida.", tone: "success" },
};

export function AdminNotice({ status }: { status?: string }) {
  const notice = status ? messages[status] : null;

  if (!notice) {
    return null;
  }

  return (
    <div
      className={
        notice.tone === "error"
          ? "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
          : "rounded-lg border border-[#d4e9e2] bg-[#f1f8f5] px-4 py-3 text-sm font-semibold text-[#006241]"
      }
    >
      {notice.message}
    </div>
  );
}

