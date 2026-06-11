import Image from "next/image";

import { cn } from "@/lib/utils";

interface AdminImagePreviewProps {
  alt: string;
  className?: string;
  emptyLabel?: string;
  sizes?: string;
  src?: string | null;
}

export function AdminImagePreview({
  alt,
  className,
  emptyLabel = "Sem imagem",
  sizes = "96px",
  src,
}: AdminImagePreviewProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-square overflow-hidden rounded-xl border border-black/10 bg-[#f6f6f4]",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="flex flex-1 items-center justify-center px-3 text-center text-xs font-semibold text-black/40">
          {emptyLabel}
        </div>
      )}
    </div>
  );
}
