import { personalInfo } from "@/data/portfolio-data";

export function Footer() {
  return (
    <footer className="band mt-20 border-t-2 border-trace bg-background py-8">
      <p className="text-base">
        © {new Date().getFullYear()} {personalInfo.name}
      </p>
    </footer>
  );
}
