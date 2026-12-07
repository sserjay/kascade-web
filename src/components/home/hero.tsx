import Container from "../shared/container";
import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowUpRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-size-[30px_30px] text-foreground/20 mask-[radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
      />

      <Container>
        <div className="flex flex-col items-center sm:text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight font-semibold mb-4">
            Everything flows from one board. <br className="hidden lg:block" />
            Built for solo focus, freelancers, and small teams.
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">
            Organize personal goals or multi-client projects with structured
            Workspaces, Collections, Boards, and Tasks — and share deliverables
            in a built-in Client Portal when it&apos;s time to collaborate.
          </p>
          <div className="flex w-full sm:w-fit flex-col sm:flex-row items-center gap-2 mb-4">
            <Button className="py-5 px-6 w-full sm:w-fit" asChild>
              <Link href="/login">
                Start your free workspace <ArrowUpRight />
              </Link>
            </Button>
            <Button
              variant="outline"
              className="py-5 px-6  w-full sm:w-fit"
              asChild
            >
              <Link href="#features">
                Explore features <Play />
              </Link>
            </Button>
          </div>
          <span className="text-muted-foreground text-sm">
            Free forever for personal use · Upgrade anytime for Client Portal &
            Collections
          </span>
        </div>
      </Container>
    </section>
  );
}
