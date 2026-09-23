import { Container } from "@/components/marketing/Container";
import { cn } from "@/lib/utils";

/**
 * The yield engine's evidence, as four hero numbers on ink. Every figure is
 * from the engine's backtest against a commercial optimiser's real factory
 * cutting runs - don't round them up or add new ones without a source.
 */
const FIGURES = [
  {
    value: "10,832",
    label: "real factory cutting runs",
    note: "The engine was checked against a commercial optimiser's own runs before it priced a single quote.",
  },
  {
    value: "99.4%",
    label: "exact on one- and two-piece jobs",
    note: "Same sheet count as the optimiser. Across every job size it is exact more than nine times in ten.",
  },
  {
    value: "0.1%",
    label: "of jobs priced under the real sheet use",
    note: "When it differs from the optimiser, it errs on the side of your margin.",
  },
  {
    value: "42%",
    label: "of jobs charged a part sheet",
    note: "In a real factory's order history, that many jobs would have paid for a quarter or half sheet instead of a full one.",
  },
] as const;

export function YieldProof({ className }: { className?: string }) {
  return (
    <section className={cn("surface-dark ink-grid relative overflow-hidden", className)}>
      <Container className="relative py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label-mono text-[0.7rem] text-surface-dark-foreground/50">
              Nesting engine
            </p>
            <h2 className="display-md mt-4 text-balance text-surface-dark-foreground">
              An optimiser in every quote. No one has to run it.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-base leading-relaxed text-surface-dark-foreground/65">
              Most shops price material from a grid and guess. The accurate
              ones stop, run the optimiser, and type the answer back into the
              quote, which is why their customers wait for a price. Nyro lays
              every quote out on your real sheet sizes, with your blade width,
              your grain rules and your offcut rules, in microseconds. The
              price moves as fast as the pen.
            </p>
            <p className="mt-4 text-base leading-relaxed text-surface-dark-foreground/65">
              Small jobs stop being charged for a whole sheet, and big jobs stop
              being quietly under-priced. The layout sits on the quote and
              carries onto the order, so the factory cuts the nest the customer
              was priced on.
            </p>
          </div>
        </div>

        <dl className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {FIGURES.map((figure) => (
            <div
              key={figure.label}
              className="border-t border-surface-dark-foreground/25 pt-5"
            >
              <dt className="sr-only">{figure.label}</dt>
              <dd>
                <span className="font-display block text-5xl tracking-tight text-surface-dark-foreground tabular-nums md:text-6xl">
                  {figure.value}
                </span>
                <span className="mt-3 block text-sm font-medium text-surface-dark-foreground">
                  {figure.label}
                </span>
                <span className="mt-1.5 block text-[13px] leading-relaxed text-surface-dark-foreground/55">
                  {figure.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
