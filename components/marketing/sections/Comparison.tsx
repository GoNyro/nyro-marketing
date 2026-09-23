import { Check, X } from "lucide-react";
import { Container } from "@/components/marketing/Container";
import { Wordmark } from "@/components/marketing/Logo";

/**
 * Nyro against the setup most fabricators run today, as a head-to-head:
 * the usual stack in a muted column, Nyro in a raised ink column. No
 * competitor is named - the comparison is with the category, and every
 * "before" is a gap our own market research found across it.
 *
 * Desktop is one grid: the ink column is a single background cell spanning
 * every row, so the rows stay aligned across both sides. Below md each row
 * becomes its own before/after pair.
 */

const ROWS: { topic: string; stack: string; nyro: string }[] = [
  {
    topic: "Quoting",
    stack: "Phone calls, emails and sketches, priced by one person",
    nyro: "Customers draw and price their own jobs, around the clock",
  },
  {
    topic: "Material",
    stack: "A price grid, or someone stops to run the optimiser",
    nyro: "Every quote nested on your real sheets as it's drawn",
  },
  {
    topic: "Handover",
    stack: "Sketches re-keyed, PDFs emailed back and forth",
    nyro: "One quote, handed between customer and staff",
  },
  {
    topic: "Pricing",
    stack: "A number nobody can explain",
    nyro: "Every price explained, rule by rule",
  },
  {
    topic: "Conversations",
    stack: "Separate inboxes and WhatsApp groups",
    nyro: "Replies land in the job. Approvals take one click",
  },
  {
    topic: "Production",
    stack: "Re-drawn for layout, then again for the machine",
    nyro: "The drawing on the quote is the drawing the machine cuts",
  },
  {
    topic: "Laminate",
    stack: "Stone-first, with laminate bolted on",
    nyro: "Edge tape, substrate and grain priced properly",
  },
  {
    topic: "Systems",
    stack: "Six to eight separate tools",
    nyro: "One system, from first sketch to paid invoice",
  },
];

export function Comparison() {
  return (
    <section className="surface-gray border-t border-border">
      <Container className="py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="label-mono text-[0.65rem] text-muted-foreground">
              Why Nyro
            </p>
            <h2 className="display-md mt-4 text-balance">
              A system, not a stack.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:col-span-6">
            The usual benchtop office runs a quoting tool, a layout tool, a
            scheduling board, spreadsheets, an inbox and a WhatsApp group, with
            someone re-typing the job between each. Nyro is one system from the
            first sketch to the paid invoice.
          </p>
        </div>

        <div className="relative mt-14 md:mt-16 md:grid md:grid-cols-[9rem_1fr_1fr] lg:grid-cols-[11rem_1fr_1fr]">
          {/* the raised ink column behind every Nyro cell (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[calc((100%-9rem)/2)] rounded-2xl bg-surface-dark shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] ring-1 ring-black/10 md:block lg:w-[calc((100%-11rem)/2)] md:-my-4"
          />

          {/* header row */}
          <div className="hidden md:block" />
          <div className="hidden items-end px-6 pb-5 md:flex">
            <span className="text-sm font-medium text-muted-foreground">
              The usual stack
            </span>
          </div>
          <div className="relative hidden items-end justify-between px-7 pb-5 md:flex">
            <Wordmark tone="cream" measured={false} className="h-5" />
            <span className="label-mono text-[0.6rem] text-surface-dark-foreground/45">
              One system
            </span>
          </div>

          {ROWS.map((row) => (
            <div
              key={row.topic}
              className="border-t border-border py-5 md:contents"
            >
              <p className="label-mono text-[0.65rem] text-muted-foreground md:border-t md:border-border md:py-5 md:pr-4">
                {row.topic}
              </p>
              <p className="mt-3 flex gap-3 text-[0.95rem] leading-snug text-muted-foreground md:mt-0 md:border-t md:border-border md:px-6 md:py-5">
                <X
                  aria-label="Usual stack"
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground/45"
                  strokeWidth={1.75}
                />
                {row.stack}
              </p>
              <p className="relative mt-2 flex gap-3 rounded-lg bg-surface-dark px-4 py-3 text-[0.95rem] font-medium leading-snug text-surface-dark-foreground md:mt-0 md:rounded-none md:border-t md:border-surface-dark-foreground/10 md:bg-transparent md:px-7 md:py-5">
                <Check
                  aria-label="Nyro"
                  className="mt-0.5 size-4 shrink-0 text-brand-bright"
                  strokeWidth={2}
                />
                {row.nyro}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
