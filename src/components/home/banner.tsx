import Link from "next/link";
import Container from "../shared/container";
import { Button } from "../ui/button";
import { ArrowUpRight } from "lucide-react";

export default function Banner() {
  return (
    <section className="py-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row items-center justify-between bg-card border shadow-sm px-8 py-12 rounded-xl">
          <div>
            <h3 className="text-2xl font-semibold mb-2">
              One workspace. Every project. Complete collaboration.
            </h3>
            <p className="text-muted-foreground max-w-md">
              Create your first board in seconds — for solo projects, freelance
              clients, or your whole team.
            </p>
          </div>
          <Button className="py-5 px-6 w-full sm:w-fit" asChild>
            <Link href="/login">
              Get started free <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
