import { personalInfo } from "@/data/portfolio-data";

export function Footer() {
  return (
    <footer className="band pb-8">
      <p className="text-base">
        © {new Date().getFullYear()} {personalInfo.name}
      </p>
    </footer>
  );
}
