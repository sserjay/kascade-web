import Container from "../shared/container";

import { cn } from "cn";
import { HOW_IT_WORKS_DATA } from "@/config/how-it-works.data";
import SiteHeading from "../shared/site-heading";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-card">
      <Container>
        <SiteHeading
          title="From first board to client sign-off in four steps"
          badge="How it works"
          description="No complex workspace setup required—start with a board and layer on structure only when you need it."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {HOW_IT_WORKS_DATA.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <article key={stat.title} className="group select-none">
                <div className="flex items-start justify-between">
                  <div
                    className={cn(
                      "w-fit p-2.5 rounded-md mb-4 transition-colors",
                      stat.iconStyles,
                    )}
                  >
                    <Icon size={20} />
                  </div>
                  <span className="block font-mono text-4xl text-secondary group-hover:text-foreground transition-colors font-semibold">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-medium mb-2">{stat.title}</h3>
                <p className="text-muted-foreground text-sm leading-normal">
                  {stat.description}
                </p>
                <span className="block h-0.5 w-full bg-card mt-8 group-hover:bg-linear-to-r from-chart-1 via-chart-2 to-chart-5 transition-colors" />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
