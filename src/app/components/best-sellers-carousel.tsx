"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

interface BestSellerItem {
  image: string;
  name: string;
  category: string;
  price: string;
  href: string;
}

interface BestSellersCarouselProps {
  items: BestSellerItem[];
}

export const BestSellersCarousel = ({ items }: BestSellersCarouselProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "previous" | "next") => {
    const container = scrollContainerRef.current;

    if (!container) {
      return;
    }

    const card = container.querySelector("a");
    const cardWidth = card?.getBoundingClientRect().width ?? 320;
    const gap = 8;

    container.scrollBy({
      left: direction === "next" ? cardWidth + gap : -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="flex w-full flex-col gap-8 px-4 pb-12 md:gap-12 md:px-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-foreground text-2xl leading-[1.2] font-medium md:text-[32px]">
          Mais vendidos
        </h2>
        <div className="flex items-center gap-3">
          <Link
            href="/product"
            className="text-foreground text-sm leading-[1.5] font-medium"
          >
            Ver todos
          </Link>
          <span className="flex items-center gap-1">
            <button
              type="button"
              className="text-foreground hover:bg-accent inline-flex size-9 items-center justify-center rounded-full transition-colors active:scale-95"
              aria-label="Ver produtos anteriores"
              onClick={() => scroll("previous")}
            >
              <ChevronLeftIcon className="size-4" />
            </button>
            <button
              type="button"
              className="text-foreground hover:bg-accent inline-flex size-9 items-center justify-center rounded-full transition-colors active:scale-95"
              aria-label="Ver proximos produtos"
              onClick={() => scroll("next")}
            >
              <ChevronRightIcon className="size-4" />
            </button>
          </span>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className="scrollbar-hide flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth"
      >
        {items.map((product, index) => (
          <Link
            key={`${product.name}-${index}`}
            href={product.href}
            className="group flex w-[82vw] shrink-0 snap-start flex-col gap-2 rounded-[24px] sm:w-[calc(50%_-_4px)] lg:w-[calc(33.333%_-_6px)]"
          >
            <div className="relative h-[400px] overflow-hidden rounded-[24px] bg-[#f5f5f5]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 82vw, (max-width: 1024px) 50vw, 25vw"
                className="rounded-[24px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-2 text-base leading-[1.5]">
              <div className="flex flex-col gap-1">
                <p className="text-foreground font-medium">{product.name}</p>
                <p className="text-muted-foreground text-sm font-medium">
                  {product.category}
                </p>
              </div>
              <p className="text-foreground font-medium">{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
