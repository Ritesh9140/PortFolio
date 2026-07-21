import { SectionReveal } from "@/components/SectionReveal";
import { about } from "@/data/portfolio-data";

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="container mx-auto px-6">
        <SectionReveal className="mb-14 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-teal">
            About Me
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">
            Who I am
          </h2>
        </SectionReveal>

        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <SectionReveal className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {p}
              </p>
            ))}
          </SectionReveal>

          <SectionReveal delay={0.15} className="grid grid-cols-2 gap-4">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-6 text-center transition-transform hover:-translate-y-1"
              >
                <div className="font-display text-3xl font-bold text-gradient">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
