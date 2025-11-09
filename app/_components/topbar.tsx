"use client";

import * as React from "react";
import {
    LuClock3,
    LuHeadphones,
    LuMapPin,
    LuMessageCircleQuestion,
} from "react-icons/lu";

function formatTime(): string {
  const locale =
    typeof navigator !== "undefined" && navigator.language
      ? navigator.language
      : "en-US";
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

function useLocalTime(): string {
  const [time, setTime] = React.useState<string>("--:--");
  const timeoutId = React.useRef<number | null>(null);
  const intervalId = React.useRef<number | null>(null);

  React.useEffect(() => {
    const tick = () => setTime(formatTime());

    tick();

    const now = new Date();
    const ms = (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    timeoutId.current = window.setTimeout(() => {
      tick();
      intervalId.current = window.setInterval(tick, 60 * 1000);
    }, Math.max(ms, 0));

    return () => {
      if (timeoutId.current) window.clearTimeout(timeoutId.current);
      if (intervalId.current) window.clearInterval(intervalId.current);
    };
  }, []);

  return time;
}

export default function Topbar() {
  const time = useLocalTime();

  return (
    <div className="bg-background/90 dark:bg-background/80 text-foreground border-primary/10 backdrop-blur">
      <div className="container mx-auto px-3 sm:px-4">
        <div
          className="
            grid h-auto items-center gap-2 sm:gap-3 md:gap-4
            grid-cols-1 md:grid-cols-[1fr_auto]
            py-2 md:py-0 md:h-12
          "
        >
          <div className="min-w-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-sans">
            <div className="inline-flex min-w-0 items-center text-foreground/80">
              <LuMapPin className="mr-2 h-[18px] w-[18px] text-accent shrink-0" />
              <span className="truncate">
                House 58/A, Road 8, Dhanmondi, Dhaka 1209, Bangladesh
              </span>
            </div>

            <span className="hidden h-4 w-px bg-[color-mix(in_oklab,var(--color-primary)_24%,transparent)] sm:inline-block" />

            <div className="hidden items-center text-foreground/80 sm:inline-flex">
              <LuClock3 className="mr-2 h-[18px] w-[18px] text-accent shrink-0" />
              <span>Sun to Friday: 8:00 AM – 7:00 PM</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-start gap-x-3 gap-y-1 text-[10px] font-sans md:justify-end">
            <div className="inline-flex items-center text-foreground/80">
              <LuClock3 className="mr-2 h-[18px] w-[18px] text-accent shrink-0" />
              <span>
                Local Time:{" "}
                <span className="font-sans text-foreground">{time}</span>
              </span>
            </div>

            <span className="hidden h-4 w-px bg-[color-mix(in_oklab,var(--color-primary)_24%,transparent)] sm:inline-block" />

            <a
              href="/faq"
              className="inline-flex items-center text-foreground/80 transition-colors hover:text-accent"
            >
              <LuMessageCircleQuestion className="mr-2 h-[18px] w-[18px] text-accent shrink-0" />
              <span className="relative after:block after:h-px after:origin-left after:scale-x-0 after:bg-accent after:opacity-50 after:transition-transform hover:after:scale-x-100">
                FAQ
              </span>
            </a>

            <span className="hidden h-4 w-px bg-[color-mix(in_oklab,var(--color-primary)_24%,transparent)] sm:inline-block" />

            <a
              href="/support"
              className="inline-flex items-center text-foreground/80 transition-colors hover:text-accent"
            >
              <LuHeadphones className="mr-2 h-[18px] w-[18px] text-accent shrink-0" />
              <span className="relative after:block after:h-px after:origin-left after:scale-x-0 after:bg-accent after:opacity-50 after:transition-transform hover:after:scale-x-100">
                Support
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
