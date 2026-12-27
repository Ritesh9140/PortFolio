import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const links = [
  { icon: Github, href: personalInfo.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("-ml-3 flex items-center gap-1", className)}>
      {links.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-11 w-11 items-center justify-center rounded-md transition-colors hover:bg-foreground/10"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
