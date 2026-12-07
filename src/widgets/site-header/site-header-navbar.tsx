import { SITE_HEADER_DATA } from "@/config/site-header.data";
import Link from "next/link";

export default function SiteHeaderNavbar() {
  return (
    <ul className="flex items-center gap-4 lg:gap-8">
      {SITE_HEADER_DATA.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="text-sm text-muted-foreground font-medium tracking-wide hover:text-foreground transition-colors"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
