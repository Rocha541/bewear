import { ShoppingBagIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { formatCentsToBRL } from "@/components/helpers/money";
import { productTable, productVariantTable } from "@/db/schema";
import { cn } from "@/lib/utils";

interface ProductItemProps {
  product: typeof productTable.$inferSelect & {
    variants: (typeof productVariantTable.$inferSelect)[];
  };
  badge?: string;
  textContrainerClassName?: string;
}

const ProductItem = ({
  product,
  badge = "Premium",
  textContrainerClassName,
}: ProductItemProps) => {
  const firstVariant = product.variants[0];

  return (
    <Link
      href={`/product/${firstVariant.slug}`}
      className="group flex h-full min-w-[220px] flex-col overflow-hidden rounded-[24px] bg-white p-3 shadow-[var(--fashion-card-shadow)] transition-transform duration-200 hover:-translate-y-0.5 md:min-w-0"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#edebe9]">
        <Image
          src={firstVariant.imageUrl}
          alt={firstVariant.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
          className="rounded-[24px] object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={cn(
            "absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold shadow-[var(--fashion-card-shadow)]",
            badge === "Premium"
              ? "border border-[#cba258] bg-white text-[#8b6a22]"
              : "bg-[#006241] text-white",
          )}
        >
          {badge}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col gap-2 px-1 pt-4",
          textContrainerClassName,
        )}
      >
        <div className="min-w-0 flex-1">
          <p className="text-foreground truncate text-sm font-semibold">
            {product.name}
          </p>
          <p className="text-muted-foreground mt-1 line-clamp-2 text-xs leading-5">
            {product.description}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3 pt-2">
          <p className="truncate text-base font-semibold text-[#006241]">
            {formatCentsToBRL(firstVariant.priceInCents)}
          </p>
          <span className="bg-primary flex size-10 items-center justify-center rounded-full text-white transition-transform duration-200 group-active:scale-95">
            <ShoppingBagIcon className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductItem;
