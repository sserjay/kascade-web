import Logo from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SITE_HEADER_DATA } from "@/config/site-header.data";
import { Menu } from "lucide-react";
import Link from "next/link";

export default function SiteMobileHeader() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="sm:hidden">
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent className="flex flex-col">
        <SheetHeader className="border-b">
          <SheetTitle>
            <Logo iconOnly />
          </SheetTitle>
        </SheetHeader>

        <nav className="flex-1 px-4">
          <ul className="flex flex-col items-start gap-4">
            {SITE_HEADER_DATA.map((item) => (
              <li key={item.label}>
                <SheetClose asChild>
                  <Link
                    href={`/${item.href}`}
                    className="text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-2 border-t p-4">
          <Button variant="outline" size="lg" className="w-full" asChild>
            <SheetClose asChild>
              <Link href="/sign-in">Login</Link>
            </SheetClose>
          </Button>

          <Button size="lg" className="w-full" asChild>
            <SheetClose asChild>
              <Link href="/sign-up">Sign Up</Link>
            </SheetClose>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
