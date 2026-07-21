import { Briefcase } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { experience } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="container mx-auto px-6">
        <SectionReveal className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-teal">
            Career So Far
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Experience</h2>
        </SectionReveal>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border sm:left-1/2" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <SectionReveal key={item.role} delay={i * 0.1} className="relative">
                <div
                  className={cn(
                    "flex flex-col gap-4 sm:flex-row",
                    i % 2 === 1 && "sm:flex-row-reverse",
                  )}
                >
                  <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background sm:left-1/2 sm:-translate-x-1/2">
                    <Briefcase className="h-4 w-4 text-primary" />
                  </div>

                  <div className="w-full pl-14 sm:w-1/2 sm:pl-0 sm:even:pl-0">
                    <div
                      className={cn(
                        "glass-card rounded-2xl p-6",
                        item.highlight && "border-primary/40",
                        i % 2 === 1 ? "sm:ml-10" : "sm:mr-10",
                      )}
                    >
                      <p className="font-mono text-xs uppercase tracking-wide text-accent-teal">
                        {item.period}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-muted-foreground">{item.org}</p>
                      <ul className="mt-4 space-y-2">
                        {item.points.map((point, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-teal" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
