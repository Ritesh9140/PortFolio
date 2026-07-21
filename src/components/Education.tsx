import { GraduationCap } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { education } from "@/data/portfolio-data";

export function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="container mx-auto px-6">
        <SectionReveal className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-teal">
            Academics
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Education</h2>
        </SectionReveal>

        <div className="mx-auto max-w-3xl space-y-6">
          {education.map((item, i) => (
            <SectionReveal key={item.school} delay={i * 0.1}>
              <div className="glass-card flex flex-col gap-4 rounded-2xl p-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{item.school}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.degree}</p>
                  </div>
                </div>
                <div className="pl-15 text-left sm:pl-0 sm:text-right">
                  <p className="font-mono text-sm text-accent-teal">{item.period}</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{item.detail}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
