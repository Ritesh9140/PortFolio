import { Carton, LabelCell } from "@/components/Carton";
import { SectionHeading } from "@/components/SectionHeading";
import { TruckFigure } from "@/components/TruckFigure";
import { experience, type ExperienceItem } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

function JobCarton({ item, className }: { item: ExperienceItem; className?: string }) {
  return (
    <Carton className={className}>
      <div className="grid divide-y-2 divide-[#15181b] sm:grid-cols-[1fr_auto] sm:divide-x-2 sm:divide-y-0">
        <LabelCell name={item.orgLabel ?? "Company"}>
          <p className="text-lg font-semibold leading-snug">{item.org}</p>
        </LabelCell>
        <LabelCell name="Dates">
          <p className="whitespace-nowrap text-lg font-semibold leading-snug">{item.period}</p>
        </LabelCell>
      </div>
      <LabelCell name="Role" className="border-t-2 border-[#15181b]">
        <h3 className="mt-0.5 font-display text-3xl leading-none sm:text-4xl">{item.role}</h3>
      </LabelCell>
      <LabelCell name="Contents" className="border-t-2 border-[#15181b]">
        <ul className="mt-1 max-w-[44rem] space-y-3 text-[17px] leading-relaxed">
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </LabelCell>
      <LabelCell name="Packed with" className="border-t-2 border-[#15181b]">
        <p className="text-[17px] font-semibold">{item.tech.join(", ")}</p>
      </LabelCell>
    </Carton>
  );
}

export function Experience() {
  const [current, ...earlier] = experience;
  return (
    <section id="experience" className="mt-20 lg:mt-28">
      <div className="panel mx-edge lg:py-10">
        <SectionHeading title="Experience" chips={["YOLO", "ByteTrack", "MLflow"]} />
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-16 px-5 lg:mt-20 lg:grid-cols-[1.15fr_1fr] lg:px-edge">
        <JobCarton item={current} />
        {current.accuracy && <TruckFigure {...current.accuracy} />}
      </div>
      <div className="mt-20 grid items-end gap-x-16 gap-y-16 px-5 lg:grid-cols-[1.35fr_1fr] lg:px-edge">
        {earlier.map((item, i) => (
          <JobCarton key={item.org} item={item} className={cn(i % 2 === 0 && "carton-dark")} />
        ))}
      </div>
    </section>
  );
}
