import Logo from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

import Sidebar from "../sidebar/sidebar";

export default function DashboardMobileHeader() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="lg:hidden">
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent className="flex flex-col" side="left">
        <SheetHeader className="border-b">
          <SheetTitle>
            <Logo iconOnly />
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-4 flex-1 px-4">
          <Sidebar />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
