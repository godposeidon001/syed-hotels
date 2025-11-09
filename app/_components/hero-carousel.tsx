"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

type Slide = {
  id: number;
  image: string;
  subtitle: string;
  title: string;
  desc: string;
  button: string;
  href?: string;
};

type HeroCarouselProps = {
  slides: Slide[];
  intervalMs?: number;
  className?: string;
};

export default function HeroCarousel({
  slides,
  intervalMs = 6000,
  className = "",
}: HeroCarouselProps) {
  const [index, setIndex] = React.useState<number>(0);
  const [hover, setHover] = React.useState<boolean>(false);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const touchStartX = React.useRef<number | null>(null);
  const touchDeltaX = React.useRef<number>(0);

  const length = slides.length;

  const goTo = React.useCallback(
    (i: number) => {
      const mod = ((i % length) + length) % length;
      setIndex(mod);
    },
    [length]
  );

  const next = React.useCallback(() => goTo(index + 1), [index, goTo]);
  const prev = React.useCallback(() => goTo(index - 1), [index, goTo]);

  React.useEffect(() => {
    if (hover || length <= 1) return;
    const id = window.setTimeout(() => {
      next();
    }, intervalMs);

    const onVis = () => {
      if (!document.hidden) {
        window.clearTimeout(id);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [hover, length, intervalMs, next]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || !trackRef.current) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    const percent = (touchDeltaX.current / trackRef.current.clientWidth) * 100;
    trackRef.current.style.transitionDuration = "0ms";
    trackRef.current.style.transform = `translate3d(calc(${
      -index * 100
    }% + ${percent}%), 0, 0)`;
  };

  const onTouchEnd = () => {
    if (trackRef.current) {
      trackRef.current.style.transitionDuration = "";
      trackRef.current.style.transform = `translate3d(${-index * 100}%,0,0)`;
    }
    const delta = touchDeltaX.current;
    touchStartX.current = null;
    touchDeltaX.current = 0;
    const threshold = 50; // px
    if (Math.abs(delta) > threshold) {
      if (delta > 0) prev();
      else next();
    }
  };

  return (
    <div>
      <section
        className={[
          "relative w-full overflow-hidden",
          "bg-background text-foreground border border-border/60",
          "rounded-(--radius) shadow-sm",
          "mt-10 mb-10",
          className,
        ].join(" ")}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        aria-roledescription="carousel"
      >
        <div
          ref={trackRef}
          className="relative flex transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: `translate3d(${-index * 100}%,0,0)` }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {slides.map((s, i) => (
            <article
              key={s.id}
              className="relative min-w-full"
              aria-hidden={i !== index}
            >
              <div className="relative h-[58vh] md:h-[60vh]">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 768px) 100vw, 100vw"
                  className="object-cover"
                />

                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.12_0_0)/24%,transparent_45%)] dark:bg-[linear-gradient(to_top,oklch(0.10_0_0)/34%,transparent_50%)]" />

                  <div className="absolute inset-0 bg-[radial-gradient(150%_100%_at_0%_50%,transparent_0%,oklch(0_0_0/0.28)_52%,transparent_60%)] opacity-60 dark:opacity-70" />
                </div>
              </div>

              <div>
                <div className="pointer-events-none absolute inset-0 md:ml-12 lg:ml-16">
                  <div className="mx-auto flex h-full items-center px-4">
                    <div className="pointer-events-auto max-w-[60ch] rounded-2xl bg-background/70 p-4 shadow-sm backdrop-blur-md md:p-6 lg:p-8 dark:bg-background/65">
                      <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-secondary/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-secondary-foreground shadow-sm backdrop-blur">
                        <span className="inline-block size-1.5 rounded-full bg-primary" />
                        {s.subtitle}
                      </p>
                      <h2 className="text-balance font-sans text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
                        {s.title}
                      </h2>
                      <p className="mt-3 text-pretty text-sm text-muted-foreground md:mt-4 md:text-base">
                        {s.desc}
                      </p>
                      <div className="mt-5">
                        <Button
                          asChild
                          size="lg"
                          className="rounded-xl shadow-sm"
                        >
                          <Link href={s.href ?? "/rooms"}>{s.button}</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-2 md:px-3">
          <ControlButton
            label="Previous slide"
            onClick={prev}
            className="left-0"
          >
            <ChevronLeft className="size-5 md:size-6" />
          </ControlButton>
          <ControlButton label="Next slide" onClick={next} className="right-0">
            <ChevronRight className="size-5 md:size-6" />
          </ControlButton>
        </div>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-5">
          <div className="flex items-center gap-2">
            {slides.map((_, i) => {
              const active = i === index;
              return (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={active ? "true" : undefined}
                  className={[
                    "h-2.5 rounded-full border border-border/70 transition-all",
                    active
                      ? "w-6 bg-primary"
                      : "w-2.5 bg-muted hover:bg-muted/80",
                  ].join(" ")}
                />
              );
            })}
          </div>

          {length > 1 && (
            <div
              key={index}
              className="h-0.5 w-28 overflow-hidden rounded-full bg-muted"
              aria-hidden
            >
              {!hover && (
                <span
                  className="block h-full bg-primary"
                  style={{
                    animation: `hc-progress ${intervalMs}ms linear forwards`,
                  }}
                />
              )}
            </div>
          )}
        </div>

        <style jsx>{`
          @keyframes hc-progress {
            from {
              transform: translateX(-100%);
            }
            to {
              transform: translateX(0%);
            }
          }
        `}</style>
      </section>
    </div>
  );
}

function ControlButton({
  children,
  onClick,
  label,
  className = "",
}: React.PropsWithChildren<{
  onClick: () => void;
  label: string;
  className?: string;
}>) {
  return (
    <div className={["relative", className].join(" ")}>
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        className={[
          "pointer-events-auto inline-grid place-items-center",
          "rounded-full border border-border/60 bg-background/70 backdrop-blur",
          "hover:bg-muted active:scale-[0.98] transition",
          "size-9 md:size-10 shadow-sm",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        ].join(" ")}
      >
        {children}
      </button>
    </div>
  );
}
