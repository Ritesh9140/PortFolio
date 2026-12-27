import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/hooks/use-theme";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BoardBackground, ScrollTrace } from "@/components/BoardBackground";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={150}>
          <BoardBackground>
            <Navbar />
            <main className="relative overflow-x-clip">
              <ScrollTrace />
              <Hero />
              <About />
              <Experience />
              <Projects />
              <Skills />
              <Education />
              <Contact />
            </main>
            <Footer />
          </BoardBackground>
          <Toaster position="top-right" />
        </TooltipProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
