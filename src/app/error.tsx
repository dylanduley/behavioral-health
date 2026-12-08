"use client";

import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-lg px-6 py-20 text-center">
      <h1 className="font-display text-4xl">Something went wrong</h1>
      <EmptyState className="mt-8" art="worry" title="That was not supposed to happen">
        Nothing you entered was lost on purpose. Try again, and if it keeps happening, reload the page.
      </EmptyState>
      <Button className="mt-6" onClick={reset}>Try again</Button>
      <p className="mt-6 text-sm">Need support now? <a className="font-medium underline underline-offset-4" href="tel:988">Call or text 988</a>.</p>
    </main>
  );
}
