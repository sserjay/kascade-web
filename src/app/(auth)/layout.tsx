export const instant = false;

import Container from "@/components/shared/container";
import Logo from "@/components/shared/logo";
import { ModeToggle } from "@/components/shared/mode-toggle";
import { requireGuest } from "@/lib/session";

interface Props {
  children: React.ReactNode;
}

export default async function AuthLayout({ children }: Props) {
  await requireGuest();

  return (
    <div className="relative flex min-h-svh flex-col">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[30px_30px] text-foreground/20 mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
      />
      <header>
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Logo />
            <ModeToggle />
          </div>
        </Container>
      </header>
      <main className="flex flex-1 items-center justify-center">
        <Container>
          <div className="flex items-center justify-center py-8">
            {children}
          </div>
        </Container>
      </main>
    </div>
  );
}
