export type NavigationLink = {
  label: string;
  href: string;
};

export const SITE_HEADER_DATA: NavigationLink[] = [
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "Use Cases",
    href: "#use-cases",
  },
  {
    label: "Client Portal",
    href: "#client-portal",
  },
  {
    label: "Pricing",
    href: "#pricing",
  },
] as const;
