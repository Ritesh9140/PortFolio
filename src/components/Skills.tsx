import { SectionReveal } from "@/components/SectionReveal";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/data/portfolio-data";

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="container mx-auto px-6">
        <SectionReveal className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-teal">
            Toolbox
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Skills</h2>
        </SectionReveal>

        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
          {skills.map((group, i) => (
            <SectionReveal key={group.category} delay={i * 0.08}>
              <div className="glass-card h-full rounded-2xl p-7">
                <h3 className="font-display text-lg font-semibold text-primary">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
