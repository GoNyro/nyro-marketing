import { MessagesSquare, PencilRuler, Repeat2 } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/marketing/Container";
import { HomeHero } from "@/components/marketing/sections/HomeHero";
import { FeatureRows, type FeatureRow } from "@/components/marketing/sections/FeatureRows";
import { ProductStack } from "@/components/marketing/sections/ProductStack";
import { SlimCta } from "@/components/marketing/sections/SlimCta";
import { YieldProof } from "@/components/marketing/sections/YieldProof";
import { Comparison } from "@/components/marketing/sections/Comparison";
import { Integrations } from "@/components/marketing/sections/Integrations";
import Image from "next/image";
import {
  Faq,
  faqItemsToSchema,
  type FaqItem,
} from "@/components/marketing/sections/Faq";
import { Section } from "@/components/marketing/primitives/Section";

export const metadata = buildMetadata({
  titleAbsolute: "Nyro - Quote, make and sell benchtops on one platform",
  title: "Quote, make and sell benchtops on one platform",
  description:
    "Nyro is the platform for benchtop fabricators and the retailers who sell their work. Customers quote themselves on your catalog and prices, the factory runs from quote to delivery, and retailers quote in store into any fabricator on Nyro.",
  path: "/",
});

const WHY_ROWS: FeatureRow[] = [
  {
    icon: PencilRuler,
    title: "The customer draws it.\nNyro prices it.",
    lead: "The people who know the job draw the job.",
    body: [
      "Kitchen companies, joiners and builders draw the benchtop themselves, against the catalog you share with them and at the prices you set for their account. Every change re-prices as they draw: material, edges, cutouts, joins, delivery.",
      "Your estimator stops re-typing sketches and starts reviewing finished quotes.",
    ],
  },
  {
    icon: Repeat2,
    title: "One quote, passed\nbetween you and them.",
    lead: "Customer starts it, your team finishes it, or the other way round.",
    body: [
      "A customer drafts the job and sends it to you for review. Your estimator takes it over, fixes the seam, sends it back priced, and the customer approves. Or you start it and hand it to them to tweak. Nyro always knows who holds the quote: whoever holds it edits, everyone else reviews.",
      "Nobody re-keys a customer's sketch, nobody emails a PDF back and forth, and nobody converts anything. Approval makes the order, with the price locked.",
    ],
  },
  {
    icon: MessagesSquare,
    title: "Every conversation\non the job.",
    lead: "No more WhatsApp groups, lost email chains or \"who said that?\"",
    body: [
      "Every quote and order has its own conversation, carried from the first sketch to the delivery truck. Customers reply from their own inbox and the reply lands in the job. Staff talk privately in internal notes the customer never sees. Drawing, seam, colour and site-ready sign-offs are one click from the app or the email, recorded with name, time and version.",
      "A \"waiting on us\" view shows every customer message still unanswered and for how long, so nothing sits.",
    ],
  },
];

const FAQS: FaqItem[] = [
  {
    q: "What is Nyro?",
    a: "Nyro is a platform for quoting, making and selling benchtops. It has three products. The Customer Portal lets a fabricator's customers quote themselves. The Fabrication Platform runs a fabricator's whole operation, from quote to delivery. The Retailer Platform lets retail stores quote customers on the spot and send the job to any fabricator on Nyro.",
  },
  {
    q: "Which product should a fabricator start with?",
    a: "Most fabricators start with the Customer Portal. It puts quoting in your customers' hands and hands approved jobs to the production system you already use. When you want production, stock, delivery and invoicing on Nyro too, you switch on the Fabrication Platform and everything you've built carries over.",
  },
  {
    q: "Do I have to replace my existing production system to use Nyro?",
    a: "No. The Customer Portal sits in front of whatever you run today. Quotes come in, you approve them, and the approved drawing goes to your existing system as machine-ready files. The Fabrication Platform is there when you want to run the factory on Nyro as well.",
  },
  {
    q: "How does pricing work?",
    a: "You own the pricing. Materials, machining, edge profiles, cutouts and delivery are priced from rules you set, and every customer is assigned a price level. As a customer draws, the price updates in front of them, so the number they see is always the number you set.",
  },
  {
    q: "What does the Retailer Platform do?",
    a: "It lets a retailer's store staff quote a customer while they're still in the store, against the catalog and trade prices of any fabricator on Nyro. The retailer adds their own margin and branding. When the customer approves, the job goes to the fabricator to make and deliver, at the price both sides agreed.",
  },
  {
    q: "Can my customers see my costs, or each other's prices?",
    a: "No. Each customer sees only the catalog you share with them, at their own price level. A retailer never sees another retailer's margin, and a fabricator never sees what a retailer charges the homeowner. Every business on Nyro has its own private account.",
  },
  {
    q: "How is Nyro different from other benchtop software?",
    a: "Most benchtop offices run a stack: a quoting tool, a separate layout tool, a scheduling board, spreadsheets, an inbox and a WhatsApp group, with someone re-typing the job between them. Nyro is one system. Customers draw and price their own jobs, every quote is nested on your real sheets as it's drawn, customer and staff hand the same quote back and forth, every conversation and approval lives on the job, and the drawing on the quote is the drawing your machine cuts.",
  },
  {
    q: "What does Nyro connect to?",
    a: "Your accounting software for invoices and payments, email that works with any inbox (replies land in the job) and text messages, kitchen design software for jobs your customers have already drawn, your CNC machines for programs, your existing production software if you keep it, material suppliers for ranges and prices, freight providers for booking and tracking, and automation platforms for everything else. Tell us what you run in the demo.",
  },
  {
    q: "How do I get started?",
    a: "Book a demo. We load a sample catalog with your materials and prices and walk you through the portal the way your customers would use it.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", href: "/" }])} />
      <JsonLd data={faqPageSchema(faqItemsToSchema(FAQS))} />

      <HomeHero />

      {/* The argument */}
      <section className="surface-gray border-t border-border">
        <Container className="py-20 md:py-28">
          <h2 className="display-md max-w-2xl text-balance">
            Your factory can cut faster than your office can quote.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Every job starts as a phone call and a sketch, waits for the one
            person who can price it, and gets re-typed at every step after
            that. Nyro fixes the front of the business first, then runs the
            rest of it.
          </p>
          <FeatureRows rows={WHY_ROWS} className="mt-16" />
        </Container>
      </section>

      <YieldProof />

      <SlimCta
        title="Watch a quote price itself."
        sub="Thirty minutes on your materials, your sheet sizes and your prices. No prep required."
      />

      {/* The three products */}
      <div id="products" className="scroll-mt-16">
        <ProductStack />
      </div>

      <Comparison />

      <Integrations />

      {/* Proof - built by people who have run a factory. Editorial split:
          documentary photograph left, the claim right. The case-study film
          and testimonial get their own session later. */}
      <section className="surface-gray border-t border-border">
        <Container className="py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl ring-1 ring-black/5">
                <Image
                  src="/photos/slabs-hook.webp"
                  alt="Stone slabs standing in a rack beneath a lifting beam and hook in a fabrication workshop"
                  width={1200}
                  height={1500}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="block h-auto w-full object-cover"
                />
              </div>
              <figcaption className="label-mono mt-3 text-[0.65rem] text-muted-foreground">
                Slab rack, lifting beam
              </figcaption>
            </figure>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="display-md text-balance">
                Built by fabricators, for fabricators.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Nyro was built by people who have run a benchtop factory and
                quoted the jobs themselves. Every workflow exists because a
                real factory needed it: the quoting queue, the re-typed
                drawing, the price list three revisions stale.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                It was proven on a real factory floor before it was offered
                to anyone else.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <Section surface="card">
        <Faq
          items={FAQS}
          sub="The three Nyro products, and how to pick where to start."
        />
      </Section>

      <SlimCta />
    </>
  );
}
