"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5">
      <section className="max-w-md rounded-xl bg-white p-6 text-center shadow-[var(--fashion-card-shadow)]">
        <p className="text-sm font-semibold uppercase text-[#006241]">
          Algo saiu do lugar
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-foreground">
          Nao foi possivel carregar esta tela.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {error.message || "Tente atualizar a pagina ou voltar em instantes."}
        </p>
        <Button className="mt-6" onClick={reset}>
          Tentar novamente
        </Button>
      </section>
    </main>
  );
}
