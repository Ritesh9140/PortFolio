import { Github } from "lucide-react";
import { ChipRow, SectionHeading } from "@/components/SectionHeading";
import { BlinkDiagram } from "@/components/BlinkDiagram";
import { FindingChart } from "@/components/FindingChart";
import { Button } from "@/components/ui/button";
import { attendanceProject, featuredProject, otherProject } from "@/data/portfolio-data";

function CodeLink({ href, project }: { href: string; project: string }) {
  return (
    <Button variant="outline" size="lg" asChild className="border-2 border-foreground">
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Github />
        View code<span className="sr-only"> for {project}</span>
      </a>
    </Button>
  );
}

function Tools({ items }: { items: string[] }) {
  return <p className="mt-4 text-lg font-semibold">{items.join(", ")}</p>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 max-w-[42rem] space-y-3 text-lg leading-relaxed text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <section id="projects">
      <div className="band overflow-hidden bg-card/80 py-20 lg:py-28">
        <SectionHeading title="Projects" chips={["MySQL", "Pandas", "Power BI"]} />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <h3 className="font-display text-4xl leading-none sm:text-5xl">{featuredProject.title}</h3>
            <Tools items={featuredProject.tech} />
          </div>
          <div>
            <p className="max-w-[42rem] text-xl leading-relaxed">{featuredProject.summary}</p>
            <div className="mt-6">
              <CodeLink href={featuredProject.github} project={featuredProject.title} />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-x-14 gap-y-14 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto] lg:gap-y-0">
          {featuredProject.findings.map((finding) => (
            <FindingChart key={finding.title} {...finding} />
          ))}
        </div>
      </div>

      <div className="band grid overflow-hidden gap-x-20 gap-y-16 py-20 lg:grid-cols-[1.25fr_1fr] lg:py-28">
        <div>
          <h3 className="font-display text-4xl leading-none sm:text-5xl">{attendanceProject.title}</h3>
          <Tools items={attendanceProject.tech} />
          <Bullets items={attendanceProject.bullets} />
          <div className="mt-6">
            <CodeLink href={attendanceProject.github} project={attendanceProject.title} />
          </div>
        </div>
        <BlinkDiagram />

        <div>
          <h3 className="font-display text-3xl leading-none sm:text-4xl">{otherProject.title}</h3>
          <Tools items={otherProject.tech} />
          <Bullets items={otherProject.bullets} />
          <div className="mt-6">
            <CodeLink href={otherProject.github} project={otherProject.title} />
          </div>
        </div>
        <ChipRow names={["React", "Node.js", "MongoDB"]} className="hidden self-center lg:block" />
      </div>
    </section>
  );
}
