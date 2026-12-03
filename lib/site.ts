export const siteConfig = {
  name: "Nyro",
  shortName: "Nyro",
  // Canonical marketing URL: the origin the site is actually served from.
  // gonyro.com redirects (308) to www.gonyro.com at the edge, so the
  // canonical, sitemap, robots and schema @ids must all name www - a canonical
  // that redirects tells Google two different addresses are the real page.
  // If the edge redirect ever flips to the apex, flip this with it. The
  // platform app sits on app. and each tenant on its own subdomain
  // (acmestone.gonyro.com). Overridable via env. Trailing slash stripped
  // at the source so every consumer (schema @id builders, OG URLs, sitemap)
  // concatenates against a clean origin.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gonyro.com").replace(
    /\/$/,
    "",
  ),
  // Product app (login / signup) destination.
  appUrl: "https://app.gonyro.com",
  // Primary CTA destination ("Book a demo"). Env-overridable so the rep or a
  // round-robin/team link can change without a code change.
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ?? "mailto:hello@gonyro.com",
  description:
    "Nyro is the platform for quoting, making and selling benchtops. Fabricators give their customers a portal to quote themselves, run the whole job from quote to delivery, and take orders from retailers who quote in store.",
  locale: "en-NZ",
  defaultOgImage: "/api/og",
  contactEmail: "hello@gonyro.com",
  legal: {
    entity: "Nyro",
    address: ["Auckland", "New Zealand"],
    privacyEmail: "hello@gonyro.com",
    // NZ-established controller: the NZ Privacy Act 2020 applies and the
    // Office of the Privacy Commissioner is the regulator.
    regulator: "Office of the Privacy Commissioner (NZ)",
    regulatorUrl: "https://www.privacy.org.nz/your-rights/making-a-complaint/",
    privacyUpdated: "2026-08-09",
    termsUpdated: "2026-08-09",
  },
  founders: ["Nyro Team"],
  socials: {
    linkedin: "https://www.linkedin.com/company/gonyro",
  },
  footerNav: [
    {
      heading: "Products",
      links: [
        { label: "Customer Portal", href: "/customer" },
        { label: "Fabrication Platform", href: "/fabricator" },
        { label: "Retailer Platform", href: "/retailer" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Book a demo", href: "/contact" },
      ],
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
export type FooterGroup = (typeof siteConfig.footerNav)[number];
export type FooterLink = FooterGroup["links"][number];

// Primary nav - the three products in the order a buyer meets them (portal
// first, the full platform behind it, retail on top), then Pricing and
// Company.
export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { heading: string; links: NavLink[] };
export type NavEntry =
  | { label: string; href: string } // plain link
  | { label: string; groups: NavGroup[]; footerLink?: NavLink }; // dropdown

export const NAV: NavEntry[] = [
  {
    label: "Products",
    groups: [
      {
        heading: "For Fabricators",
        links: [
          {
            label: "Customer Portal",
            href: "/customer",
            description: "Your customers quote themselves, on your terms",
          },
          {
            label: "Fabrication Platform",
            href: "/fabricator",
            description: "Run the whole job, from quote to delivery",
          },
        ],
      },
      {
        heading: "For Retailers",
        links: [
          {
            label: "Retailer Platform",
            href: "/retailer",
            description: "Quote in store, into any fabricator on Nyro",
          },
        ],
      },
    ],
    footerLink: { label: "Which product is right for you? →", href: "/#products" },
  },
  { label: "Pricing", href: "/pricing" },
  {
    label: "Company",
    groups: [
      {
        heading: "Company",
        links: [
          { label: "About Nyro", href: "/about" },
          { label: "Blog", href: "/blog" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
];
