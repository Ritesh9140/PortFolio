import { about } from "@/data/portfolio-data";

export function About() {
  return (
    <section id="about" className="panel mx-edge grid gap-8 lg:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      <h2 data-stop className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.02]">{about.lead}</h2>
      <p className="max-w-[38rem] self-end text-xl leading-relaxed soft">{about.body}</p>
    </section>
  );
}
