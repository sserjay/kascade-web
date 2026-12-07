export type NavigationLink = {
  label: string;
  href: string;
};

export type FooterGroup = {
  label: string;
  items: NavigationLink[];
};

export const FOOTER_DATA: FooterGroup[] = [
  {
    label: "Product",
    items: [
      { label: "Overview", href: "/#overview" },
      { label: "Features", href: "/#features" },
      { label: "Client Portal", href: "/#client-portal" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    label: "Use Cases",
    items: [
      { label: "For Freelancers", href: "/#freelancers" },
      { label: "For Teams", href: "/#teams" },
      { label: "Personal Projects", href: "/#personal-projects" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

export const FOOTER_LEGAL: NavigationLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];
