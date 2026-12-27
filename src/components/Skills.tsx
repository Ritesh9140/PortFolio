import { skills } from "@/data/portfolio-data";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

const SHADES = ["", "crate-dark", "", "crate-light"];

/** A warehouse rack: one bay per category, one crate per skill. */
export function Skills() {
  return (
    <section id="skills" className="band overflow-hidden bg-card/80 py-20 lg:py-28">
      <SectionHeading title="Skills" chips={["Python", "SQL", "R"]} />

      <dl className="mt-10 grid gap-y-8 lg:mt-12">
        {skills.map((group, row) => (
          <div key={group.category} className="grid gap-x-12 gap-y-1 lg:grid-cols-[16rem_1fr]">
            <dt className="font-display text-2xl leading-tight lg:flex lg:h-24 lg:items-end lg:pb-6 lg:text-3xl">
              {group.category}
            </dt>
            <dd className="rack">
              <ul className="flex flex-wrap gap-x-7">
                {group.items.map((item, i) => (
                  <li key={item} className="flex h-24 items-end pb-3">
                    <span className={cn("crate", SHADES[(i + row) % SHADES.length])}>{item}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
