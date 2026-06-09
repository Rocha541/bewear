import Image from "next/image";
import Link from "next/link";

import { productVariantTable } from "@/db/schema";
import { cn } from "@/lib/utils";

type ProductVariant = typeof productVariantTable.$inferSelect;

interface VariantSelectorProps {
  selectedVariantSlug: string;
  variants: ProductVariant[];
}

const colorHexByName: Record<string, string> = {
  Amarela: "#facc15",
  Azul: "#2563eb",
  Bege: "#d6b98c",
  Branca: "#f8fafc",
  Branco: "#f8fafc",
  Cinza: "#9ca3af",
  Marrom: "#854d0e",
  Preta: "#171717",
  Preto: "#171717",
  Verde: "#16a34a",
  Vinho: "#7f1d1d",
};

const VariantSelector = ({
  selectedVariantSlug,
  variants,
}: VariantSelectorProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-medium text-black">Selecionar cor</h3>
      <div className="flex flex-wrap gap-4">
        {variants.map((variant) => {
          const isSelected = variant.slug === selectedVariantSlug;

          return (
            <Link
              key={variant.id}
              href={`/product/${variant.slug}`}
              aria-label={`Selecionar cor ${variant.color}`}
              className={cn(
                "relative size-[68px] overflow-hidden rounded-[24px] bg-[#eff1f3] transition-all duration-200 active:scale-95",
                isSelected
                  ? "ring-2 ring-black ring-offset-2 ring-offset-white"
                  : "ring-1 ring-[#f1f1f1]",
              )}
            >
              <Image
                src={variant.imageUrl}
                alt={variant.name}
                fill
                sizes="68px"
                className="object-cover"
              />
              <span
                className="absolute right-2 bottom-2 size-3 rounded-full border border-black/10"
                style={{
                  backgroundColor: colorHexByName[variant.color] ?? "#e5e7eb",
                }}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default VariantSelector;
