import { about } from "@/data/portfolio-data";

export function About() {
  return (
    <section id="about" className="band grid gap-8 py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:py-28">
      <h2 data-stop className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.02]">{about.lead}</h2>
      <p className="max-w-[38rem] self-end text-xl leading-relaxed text-muted-foreground">{about.body}</p>
    </section>
  );
}
