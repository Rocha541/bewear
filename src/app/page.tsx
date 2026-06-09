import Image from "next/image";
import Link from "next/link";

import { Header } from "@/components/common/header";
import { db } from "@/db";

import { BestSellersCarousel } from "./components/best-sellers-carousel";

const brandItems = [
  { src: "/nike.svg", alt: "Nike", href: "/product" },
  { src: "/adidas.svg", alt: "Adidas", href: "/product" },
  { src: "/puma.svg", alt: "Puma", href: "/product" },
  { src: "/newbalance.svg", alt: "New Balance", href: "/product" },
  { src: "/converse.svg", alt: "Converse", href: "/product" },
  { src: "/Ralph-Lauren.svg", alt: "Polo", href: "/product" },
  { src: "/Zara.svg", alt: "Zara", href: "/product" },
];

const bestSellers = [
  {
    image: "/figma-home/best-1.png",
    name: "Jaqueta Nike Club",
    category: "Men's Fleece Shacket",
    price: "R$490",
  },
  {
    image: "/figma-home/best-2.png",
    name: "Corta Vento",
    category: "Men's Fleece Shacket",
    price: "R$749",
  },
  {
    image: "/figma-home/best-3.png",
    name: "Calca Nike Club",
    category: "Men's Fleece Shacket",
    price: "R$490",
  },
  {
    image: "/figma-home/best-4.png",
    name: "Jaqueta Windrunner",
    category: "Men's Fleece Shacket",
    price: "R$749",
  },
];

const showcaseItems = [
  {
    image: "/figma-home/shoe.png",
    title: "Nike Therma FIT Headed",
    className: "bg-[#f5f5f5]",
  },
  {
    image: "/figma-home/promo-small.png",
    title: "Nike Therma FIT Headed",
    className: "bg-[#f5f5f5]",
  },
  {
    image: "/figma-home/promo-large.png",
    title: "Nike Therma FIT Headed",
    className: "bg-[#111111]",
  },
];

const normalizeProductName = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const Home = async () => {
  const products = await db.query.productTable.findMany({
    with: {
      variants: {
        orderBy: (variants, { asc }) => [
          asc(variants.createdAt),
          asc(variants.id),
        ],
      },
    },
  });
  const productHrefByName = new Map(
    products
      .filter((product) => product.variants[0])
      .map((product) => [
        normalizeProductName(product.name),
        `/product/${product.variants[0].slug}`,
      ]),
  );
  const bestSellerItems = bestSellers.map((product) => ({
    ...product,
    href:
      productHrefByName.get(normalizeProductName(product.name)) ?? "/product",
  }));

  return (
    <>
      <Header />
      <main className="bg-background mx-auto flex w-full max-w-[1440px] flex-col items-center overflow-hidden pb-12">
        <section className="flex w-full flex-col items-center gap-8 px-4 pt-8 pb-12 md:gap-12 md:px-8 md:pb-12">
          <div className="relative h-[520px] w-full overflow-hidden rounded-[24px] bg-linear-to-b from-[#111111] from-0% to-[#D4D7E4] to-360% md:h-[800px]">
            <p className="absolute top-[18%] left-[7%] z-10 text-base font-medium text-white md:text-2xl">
              LEVE UMA
            </p>
            <h1 className="absolute top-[24%] left-1/2 z-10 w-[92%] -translate-x-1/2 text-center text-[44px] leading-[0.9] font-black text-white uppercase sm:text-[64px] md:text-[76px] md:whitespace-nowrap lg:text-[92px] xl:text-[104px] 2xl:text-[118px]">
              VIDA COM ESTILO
            </h1>
            <p className="absolute top-[62%] left-[7%] z-10 max-w-[160px] text-sm leading-tight font-medium text-white uppercase md:text-2xl">
              Vista-se com atitude.
            </p>
            <p className="absolute right-[7%] bottom-[18%] z-10 hidden max-w-[220px] text-right text-sm leading-tight font-medium text-white/80 uppercase md:block md:text-2xl">
              Conforto & personalidade.
            </p>
            <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[92%] -translate-x-1/2 sm:w-[74%] md:w-[52%] lg:w-[48%] xl:w-[44%]">
              <Image
                src="/figma-home/hero.png"
                alt="Modelo usando look BEWEAR"
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 768px) 74vw, (max-width: 1024px) 52vw, (max-width: 1280px) 48vw, 44vw"
                className="translate-y-[calc(28%+30px)] scale-[2.1] rounded-[24px] object-cover object-[center_34%] sm:scale-[2] md:scale-[1.92] lg:scale-[1.85]"
                priority
              />
            </div>
            <Link
              href="/product"
              className="absolute bottom-8 left-1/2 z-30 inline-flex h-12 -translate-x-1/2 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-[#111111] transition-all duration-200 active:scale-95 md:text-base"
            >
              Comprar
            </Link>
          </div>
        </section>

        <section className="flex w-full flex-col gap-8 px-4 pb-12 md:gap-12 md:px-8">
          <h2 className="text-foreground text-2xl leading-[1.2] font-medium md:text-[32px]">
            Marcas parceiras
          </h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {brandItems.map((brand) => (
              <Link
                key={brand.alt}
                href={brand.href}
                className="group flex flex-col items-center gap-2"
              >
                <div className="flex h-20 w-full items-center justify-center rounded-[24px] bg-[#f5f5f5]">
                  <Image
                    src={brand.src}
                    alt={brand.alt}
                    width={60}
                    height={60}
                    className="max-h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <p className="text-foreground text-sm leading-[1.5] font-medium">
                  {brand.alt}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <BestSellersCarousel items={bestSellerItems} />

        <section className="grid w-full gap-2 px-4 pt-0 pb-0 md:h-[638px] md:grid-cols-[1fr_1.55fr] md:px-8">
          <div className="grid gap-2 md:grid-rows-2">
            {showcaseItems.slice(0, 2).map((item) => (
              <Link
                key={item.image}
                href={
                  productHrefByName.get(normalizeProductName(item.title)) ??
                  "/product"
                }
                className={`group relative min-h-[300px] overflow-hidden rounded-[24px] ${item.className}`}
              >
                <p className="absolute top-6 left-6 z-10 text-base leading-[1.75] font-medium text-[#111111] md:text-2xl">
                  {item.title}
                </p>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="rounded-[24px] object-contain p-3 transition-transform duration-300 group-hover:scale-105 md:p-5"
                />
                <span className="absolute right-5 bottom-5 z-10 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-medium text-[#111111] transition-transform duration-200 group-active:scale-95">
                  Comprar
                </span>
              </Link>
            ))}
          </div>

          <Link
            href={
              productHrefByName.get(
                normalizeProductName(showcaseItems[2].title),
              ) ?? "/product"
            }
            className={`group relative min-h-[520px] overflow-hidden rounded-[24px] ${showcaseItems[2].className}`}
          >
            <p className="absolute top-6 left-6 z-10 text-base leading-[1.75] font-medium text-white md:text-2xl">
              {showcaseItems[2].title}
            </p>
            <Image
              src={showcaseItems[2].image}
              alt={showcaseItems[2].title}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="rounded-[24px] object-contain p-3 transition-transform duration-300 group-hover:scale-105 md:p-5"
            />
            <span className="absolute right-5 bottom-5 z-10 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-medium text-[#111111] transition-transform duration-200 group-active:scale-95">
              Comprar
            </span>
          </Link>
        </section>
      </main>
    </>
  );
};

export default Home;
