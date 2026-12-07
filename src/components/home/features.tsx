import { cn } from "cn";
import { FEATURES_DATA } from "@/config/features.data";
import Container from "../shared/container";
import SiteHeading from "../shared/site-heading";

export default function Features() {
  return (
    <section id="features" className="py-16">
      <Container>
        <SiteHeading
          title="Four simple building blocks that scale with you"
          badge="Features"
          description="Start with a single board for personal tasks, then group boards into Collections and Workspaces as your projects grow."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES_DATA.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.title}
                className="border rounded-lg p-4 bg-card shadow-sm"
              >
                <div
                  className={cn("w-fit p-2 rounded-md mb-4", stat.iconStyles)}
                >
                  <Icon size={20} />
                </div>
                <h3 className="font-medium mb-2">{stat.title}</h3>
                <p className="text-muted-foreground text-sm leading-normal">
                  {stat.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
