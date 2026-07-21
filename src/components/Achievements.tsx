import { Trophy } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { achievements } from "@/data/portfolio-data";

export function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="container mx-auto px-6">
        <SectionReveal className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-teal">
            Recognition
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Achievements</h2>
        </SectionReveal>

        <div className="mx-auto grid max-w-3xl gap-4">
          {achievements.map((item, i) => (
            <SectionReveal key={i} delay={i * 0.06}>
              <div className="glass-card flex items-start gap-4 rounded-2xl p-6 transition-colors hover:border-primary/40">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Trophy className="h-4 w-4 text-primary" />
                </div>
                <p className="pt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {item}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
