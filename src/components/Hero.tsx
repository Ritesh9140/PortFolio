import { useEffect, useRef, useState } from "react";
import { Download, PackagePlus } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/portfolio-data";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import type { createConveyorScene } from "@/scene/conveyor-scene";

type ConveyorScene = ReturnType<typeof createConveyorScene>;

export function Hero() {
  const hostRef = useRef<HTMLDivElement>(null);
  const trackerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sceneRef = useRef<ConveyorScene | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const { theme } = useTheme();

  // three.js loads after the page is readable. Until then, and wherever WebGL
  // is missing, the plain round photo stands in for the scene.
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import("@/scene/conveyor-scene"),
      // The scene prints this typeface on its labels and counter.
      document.fonts.load('600 40px "Barlow Condensed"'),
      document.fonts.load('700 40px "Barlow Condensed"'),
    ])
      .then(([{ createConveyorScene }]) => {
        if (cancelled || !hostRef.current || !trackerRef.current || !labelRef.current) return;
        sceneRef.current = createConveyorScene({
          host: hostRef.current,
          tracker: trackerRef.current,
          trackerLabel: labelRef.current,
          photoUrl: personalInfo.portraitUrl,
          reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => !cancelled && setIsReady(true),
          onParcels: ({ full }) => !cancelled && setIsFull(full),
        });
      })
      .catch((error) => console.warn("3D scene unavailable, showing the photo instead.", error));
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
      setIsReady(false);
    };
  }, []);

  useEffect(() => sceneRef.current?.setTheme(theme), [theme, isReady]);

  return (
    <section
      id="home"
      className="hero-board flex flex-col overflow-hidden pt-24 lg:min-h-[max(100svh,40rem)] lg:pt-20"
    >
      <h1 className="extruded px-5 text-[21vw] leading-[0.84] lg:whitespace-nowrap lg:text-center lg:text-[min(12.6vw,21svh)]">
        {personalInfo.name.split(" ").map((word) => (
          <span key={word} className="block lg:inline">
            {word}{" "}
          </span>
        ))}
      </h1>

      <div className="relative flex flex-1 flex-col lg:block">
        <div ref={hostRef} className="relative h-[min(94vw,62svh)] lg:absolute lg:inset-0 lg:h-auto">
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-opacity duration-500",
              isReady && "opacity-0",
            )}
          >
            <img
              src={personalInfo.portraitUrl}
              width={880}
              height={880}
              alt={`Portrait of ${personalInfo.name}`}
              className="aspect-square h-[52%] w-auto rounded-full border-[10px] border-[#c8102e] object-cover"
            />
          </div>
        </div>
        {/* Sits over the canvas, positioned by the scene */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div ref={trackerRef} className="tracker absolute left-0 top-0 opacity-0">
            <span
              ref={labelRef}
              className="absolute left-0 top-full mt-1 whitespace-nowrap bg-[#c8102e] px-2 py-0.5 text-[15px] font-semibold text-white"
            />
          </div>
        </div>

        <div className="pointer-events-none relative grid gap-10 px-5 pb-12 pt-4 sm:grid-cols-2 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:items-end lg:justify-between lg:px-[max(1.25rem,calc((100vw-82rem)/2))] lg:pb-10">
          <div className="footprint pointer-events-auto lg:w-[19.5rem]">
            <p className="font-display text-3xl">{personalInfo.role}</p>
            <p className="mt-2 text-lg leading-snug">{personalInfo.intro}</p>
            <Button size="lg" asChild className="mt-5 bg-foreground text-background hover:bg-foreground/85">
              <a href={personalInfo.resumeUrl} download={personalInfo.resumeFileName}>
                <Download />
                Download resume
              </a>
            </Button>
            <SocialLinks className="mt-3" />
          </div>

          <div className={cn("footprint pointer-events-auto lg:w-[18rem]", !isReady && "invisible")}>
            <p className="text-lg leading-snug">
              Every package is counted once, even when it comes round again. Fixing double counts is
              part of my work at K2 Analytics.
            </p>
            <Button
              size="lg"
              variant="outline"
              disabled={isFull}
              onClick={() => sceneRef.current?.addParcel()}
              className="mt-5 border-2 border-foreground hover:bg-foreground hover:text-background"
            >
              <PackagePlus />
              {isFull ? "The belt is full" : "Add a package"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
