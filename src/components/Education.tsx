import { achievements, education } from "@/data/portfolio-data";

export function Education() {
  return (
    <section id="education" className="band grid gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
      <div>
        <h2 data-stop className="section-title">Education</h2>
        <ul className="mt-8 space-y-8">
          {education.map((item) => (
            <li key={item.school}>
              <h3 className="font-display text-3xl leading-[1.05]">{item.school}</h3>
              <p className="mt-2 text-lg">{item.degree}</p>
              <p className="text-lg text-muted-foreground">
                {item.period}, {item.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="section-title">Achievements</h2>
        <ul className="mt-8 space-y-5">
          {achievements.map((item) => (
            <li key={item.title}>
              <h3 className="font-display text-2xl leading-tight">{item.title}</h3>
              <p className="text-lg text-muted-foreground">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
