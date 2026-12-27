import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio-data";
import { useActiveSection } from "@/hooks/use-active-section";
import { LiquidGlass } from "@/components/LiquidGlass";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sectionIds = ["home", ...navLinks.map((l) => l.id)];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="band pointer-events-none fixed inset-x-0 top-3 z-50">
      <LiquidGlass className="pointer-events-auto">
        <nav aria-label="Main" className="flex h-14 items-center justify-between gap-3 pl-1.5 pr-1.5">
          <a href="#home" className="flex items-center gap-3 rounded-full pr-3 font-semibold">
            <img
              src={personalInfo.avatarUrl}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="whitespace-nowrap max-[359px]:text-sm">{personalInfo.name}</span>
          </a>

          <div className="hidden items-center lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={activeId === link.id ? "true" : undefined}
                className="relative flex h-11 items-center rounded-full px-4 text-base font-medium transition-colors hover:bg-foreground/10"
              >
                {activeId === link.id && (
                  <motion.span
                    layoutId="active-link"
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className="glass-bead absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button
              asChild
              className="hidden rounded-full bg-foreground px-5 text-background hover:bg-foreground/85 sm:inline-flex"
            >
              <a href={personalInfo.resumeUrl} download={personalInfo.resumeFileName}>
                <Download />
                Resume
              </a>
            </Button>
            <button
              onClick={() => setIsMenuOpen((o) => !o)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-foreground/10 lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </LiquidGlass>

      {/* Outside the glass bar: a backdrop filter inside another one sees nothing to blur. */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="liquid-glass liquid-glass-solid pointer-events-auto mt-2 rounded-3xl px-5 py-2 animate-in fade-in-0 slide-in-from-top-2 lg:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                "flex min-h-12 items-center border-b border-foreground/15 text-lg last:border-0",
                activeId === link.id && "font-semibold text-primary",
              )}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
