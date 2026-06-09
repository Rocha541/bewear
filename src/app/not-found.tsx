import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5">
      <section className="max-w-md rounded-xl bg-white p-6 text-center shadow-[var(--fashion-card-shadow)]">
        <p className="text-sm font-semibold uppercase text-[#006241]">
          Pagina nao encontrada
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">
          Essa area nao existe ou foi movida.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Volte para a home e continue navegando pela colecao.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/">Voltar para home</Link>
        </Button>
      </section>
    </main>
  );
}
