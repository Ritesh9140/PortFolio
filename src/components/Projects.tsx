import { ExternalLink, Github } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio-data";

export function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="container mx-auto px-6">
        <SectionReveal className="mb-16 text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-accent-teal">
            Selected Work
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Projects</h2>
        </SectionReveal>

        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
          {projects.map((project, i) => (
            <SectionReveal key={project.title} delay={i * 0.1}>
              <div className="glass-card group flex h-full flex-col rounded-2xl p-7 transition-all hover:-translate-y-1 hover:border-primary/40">
                <h3 className="font-display text-xl font-semibold leading-snug">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-teal" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge key={t} variant="outline">
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="mt-6 flex gap-3 pt-2">
                  {project.github && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.demo && (
                    <Button variant="ghost" size="sm" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
