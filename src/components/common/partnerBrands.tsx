import Image from "next/image";

const brands = [
  { src: "/nike.svg", alt: "Nike" },
  { src: "/adidas.svg", alt: "Adidas" },
  { src: "/puma.svg", alt: "Puma" },
  { src: "/newbalance.svg", alt: "New Balance" },
  { src: "/converse.svg", alt: "Converse" },
  { src: "/Zara.svg", alt: "Zara" },
];

const PartnerBrands = () => {
  return (
    <section className="mx-auto w-full max-w-6xl space-y-5 px-5 md:px-10">
      <div>
        <p className="text-xs font-semibold text-[#006241] uppercase">
          Marcas parceiras
        </p>
        <h3 className="mt-1 text-2xl font-semibold">Escolhas de referencia</h3>
      </div>
      <div className="scrollbar-hide flex w-full gap-4 overflow-x-auto pb-1">
        {brands.map((brand) => (
          <div
            key={brand.alt}
            className="flex min-w-28 flex-col items-center gap-3 rounded-xl bg-white p-4 shadow-[var(--fashion-card-shadow)]"
          >
            <Image
              className="h-14 w-20 object-contain"
              src={brand.src}
              width={100}
              height={100}
              alt={brand.alt}
              sizes="100px"
            />
            <p className="text-center text-sm font-semibold">{brand.alt}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PartnerBrands;
