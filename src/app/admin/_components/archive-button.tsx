"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

export function ArchiveButton({ label = "Arquivar" }: { label?: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="destructive"
      size="sm"
      disabled={pending}
      onClick={(event) => {
        if (!confirm("Confirma o arquivamento?")) {
          event.preventDefault();
        }
      }}
    >
      {pending ? "Arquivando..." : label}
    </Button>
  );
}

