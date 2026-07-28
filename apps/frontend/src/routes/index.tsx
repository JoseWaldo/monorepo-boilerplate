import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-28 lg:py-32 text-center">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
          <ArrowRight className="h-8 w-8 text-primary" />
        </div>

        <h1 className="max-w-2xl text-4xl leading-tight font-normal tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
          Boilerplate
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted-foreground">
          Monorepo con React, Hono, Prisma y Better Auth. Listo para construir tu proximo proyecto.
        </p>
      </main>

      <footer className="border-t border-border/30 px-4 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Boilerplate
          </p>
        </div>
      </footer>
    </div>
  );
}
