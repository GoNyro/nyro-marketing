import {
  Blocks,
  Calculator,
  Cpu,
  Mail,
  Network,
  Package,
  PencilRuler,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/marketing/Container";
import { LogoGlyph } from "@/components/marketing/Logo";
import { cn } from "@/lib/utils";

/**
 * Everything Nyro connects to, drawn as a hub: the categories on either
 * side, each wired into the one job record in the middle. Named by
 * category, never by partner - no partner names or logos on the site.
 * Pages pick the groups that matter to their reader via `groups`.
 *
 * Desktop geometry: the middle column is a fixed 16rem with the 9rem hub
 * centred in it, so the hub's edges sit at 22% and 78% of that column. Each
 * side is a column of fixed-height slots, the shorter side centred, so the
 * wire for each tile can be placed from its slot alone. The connector SVG stretches over the middle
 * column (viewBox 0-100 both ways, non-scaling strokes) and joins the two.
 */

export type IntegrationGroupKey =
  | "accounting"
  | "messages"
  | "design"
  | "production"
  | "machines"
  | "suppliers"
  | "freight"
  | "automation";

const GROUPS: Record<
  IntegrationGroupKey,
  { title: string; headline: string; icon: LucideIcon }
> = {
  accounting: {
    icon: Calculator,
    title: "Accounting software",
    headline: "Invoices out, payments back.",
  },
  messages: {
    icon: Mail,
    title: "Email & text",
    headline: "Works with any inbox.",
  },
  design: {
    icon: PencilRuler,
    title: "Kitchen design software",
    headline: "Drawn once, by whoever drew it first.",
  },
  production: {
    icon: Network,
    title: "Production software",
    headline: "Keep the system you run today.",
  },
  machines: {
    icon: Cpu,
    title: "CNC machines",
    headline: "Programs for the controllers you own.",
  },
  suppliers: {
    icon: Package,
    title: "Material suppliers",
    headline: "Ranges and prices without retyping.",
  },
  freight: {
    icon: Truck,
    title: "Freight providers",
    headline: "Book it, track it, from the order.",
  },
  automation: {
    icon: Blocks,
    title: "Everything else",
    headline: "Connect the rest of your tools.",
  },
};

const ALL: IntegrationGroupKey[] = [
  "accounting",
  "messages",
  "design",
  "production",
  "machines",
  "suppliers",
  "freight",
  "automation",
];

const HUB_LEFT = 22;
const HUB_RIGHT = 78;

function Tile({
  group,
  side,
}: {
  group: (typeof GROUPS)[IntegrationGroupKey];
  side?: "left" | "right";
}) {
  const Icon = group.icon;
  return (
    <div className="relative flex h-full items-start gap-3.5 rounded-xl bg-surface-dark-foreground/[0.04] px-4 py-3.5 ring-1 ring-surface-dark-foreground/10">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-dark-foreground/[0.06] text-brand-bright ring-1 ring-surface-dark-foreground/10">
        <Icon className="size-4" strokeWidth={1.75} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-surface-dark-foreground">
          {group.title}
        </span>
        <span className="mt-0.5 block text-[13px] leading-snug text-surface-dark-foreground/55">
          {group.headline}
        </span>
      </span>
      {side ? (
        <span
          aria-hidden
          className={cn(
            "absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-brand-bright",
            side === "left" ? "-right-[3px]" : "-left-[3px]",
          )}
        />
      ) : null}
    </div>
  );
}

function Hub({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="relative flex size-36 items-center justify-center rounded-[1.75rem] bg-surface-dark-foreground shadow-[0_0_0_10px_oklch(0.78_0.12_132/0.06),0_0_80px_-10px_oklch(0.58_0.11_132/0.55)]">
        <LogoGlyph className="size-16 text-surface-dark" />
      </div>
      <p className="label-mono mt-4 text-[0.6rem] text-surface-dark-foreground/50">
        One job record
      </p>
    </div>
  );
}

function connector(fromX: number, fromY: number, toX: number, toY: number) {
  const mid = (fromX + toX) / 2;
  return `M${fromX} ${fromY} C${mid} ${fromY} ${mid} ${toY} ${toX} ${toY}`;
}

export function Integrations({
  groups = ALL,
  title = "Plugs into the rest of your business.",
  sub = "Nyro connects to the accounts, inboxes, machines and carriers you already use, so the job never has to be typed into a second system.",
  className,
}: {
  groups?: IntegrationGroupKey[];
  title?: string;
  sub?: string;
  className?: string;
}) {
  const leftKeys = groups.slice(0, Math.ceil(groups.length / 2));
  const rightKeys = groups.slice(leftKeys.length);
  /* Both sides share one slot height; the shorter side is centred, so
     tile i of k sits in slot i + (slots - k) / 2. */
  const slots = Math.max(leftKeys.length, rightKeys.length);
  const centre = (i: number, k: number) =>
    ((i + 0.5 + (slots - k) / 2) / slots) * 100;
  /* Where each wire meets the hub: fanned a few points either side of
     centre so the wires arrive as a bus rather than one point. */
  const landing = (i: number, k: number) => 50 + (i - (k - 1) / 2) * 5;

  return (
    <section
      className={cn(
        "surface-dark ink-grid relative overflow-hidden border-t border-surface-dark-foreground/10",
        className,
      )}
    >
      <Container className="relative py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="label-mono text-[0.65rem] text-surface-dark-foreground/50">
              Integrations
            </p>
            <h2 className="display-md mt-4 text-balance text-surface-dark-foreground">
              {title}
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-surface-dark-foreground/65 lg:col-span-6">
            {sub}
          </p>
        </div>

        {/* desktop: the hub */}
        <div className="mt-16 hidden grid-cols-[1fr_16rem_1fr] lg:grid">
          <ul className="flex flex-col justify-center">
            {leftKeys.map((key) => (
              <li key={key} className="h-[5.5rem] py-2">
                <Tile group={GROUPS[key]} side="left" />
              </li>
            ))}
          </ul>

          <div className="relative">
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              {leftKeys.map((key, i) => (
                <path
                  key={key}
                  d={connector(0, centre(i, leftKeys.length), HUB_LEFT, landing(i, leftKeys.length))}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  className="stroke-surface-dark-foreground/20"
                  strokeWidth={1}
                />
              ))}
              {rightKeys.map((key, i) => (
                <path
                  key={key}
                  d={connector(100, centre(i, rightKeys.length), HUB_RIGHT, landing(i, rightKeys.length))}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  className="stroke-surface-dark-foreground/20"
                  strokeWidth={1}
                />
              ))}
            </svg>
            <Hub className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[calc(50%-0.9rem)]" />
          </div>

          <ul className="flex flex-col justify-center">
            {rightKeys.map((key) => (
              <li key={key} className="h-[5.5rem] py-2">
                <Tile group={GROUPS[key]} side="right" />
              </li>
            ))}
          </ul>
        </div>

        {/* below lg: hub on top, tiles in a grid */}
        <div className="mt-14 lg:hidden">
          <Hub />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {groups.map((key) => (
              <li key={key}>
                <Tile group={GROUPS[key]} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
