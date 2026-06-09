import Link from "next/link";

import { categoryTable } from "@/db/schema";

import { Button } from "../ui/button";

interface CategorySelectorProps {
  categories: (typeof categoryTable.$inferSelect)[];
}

const CategorySelector = ({ categories }: CategorySelectorProps) => {
  return (
    <section
      id="colecoes"
      className="mx-auto max-w-6xl rounded-xl bg-white p-5 shadow-[var(--fashion-card-shadow)] md:p-6"
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#006241] uppercase">
            Compre por estilo
          </p>
          <h2 className="text-foreground text-2xl font-semibold">Categorias</h2>
        </div>
        <p className="text-muted-foreground max-w-sm text-sm leading-6">
          Encontre pecas para trabalho, fim de semana e ocasioes especiais.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant="outline"
            className="min-h-12 bg-transparent"
            asChild
          >
            <Link href={`/category/${category.slug}`}>{category.name}</Link>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default CategorySelector;
