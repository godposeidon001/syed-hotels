// components/RoomCard.tsx
"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import * as React from "react";

type RoomCardProps = {
  image: string;
  name: string;
  type?: string;                 // "Nature & Garden"
  pricePerNight?: number;        // 130
  size?: string;                 // "32m²"
  amenities?: string[];          // ["Mini Fridge", ...]
  description?: string;          // short paragraph
  rating?: number;               // 4.6
};

function useIsTouch() {
  const [isTouch, setIsTouch] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: none)");
    const apply = () => setIsTouch(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return isTouch;
}

export default function RoomCard({
  image,
  name,
  type,
  pricePerNight,
  size,
  amenities = [],
  description,
  rating = 5,
}: RoomCardProps) {
  const isTouch = useIsTouch();
  const [expanded, setExpanded] = React.useState(false);

  return (
    <article
      className="
        group relative overflow-hidden rounded-[28px]
        border border-border bg-card text-card-foreground shadow-sm
      "
    >
      {/* Image area becomes the positioning container for ALL overlays */}
      <div
        className="
          relative h-[300px] sm:h-[340px] md:h-[380px] lg:h-[420px]
          overflow-hidden
        "
      >
        <Image
          src={image || "/placeholder-room.jpg"}
          alt={name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {/* subtle gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-background/15 to-transparent dark:from-background/50 dark:via-background/20" />

        {/* Always-visible mini panel (anchor to image wrapper) */}
        <div
          className="
            pointer-events-none absolute inset-x-4 bottom-4 md:inset-x-6
            max-[425px]:inset-x-2 max-[425px]:bottom-2
            rounded-[20px] border border-border/60 bg-background/70
            px-5 py-4 md:px-6 md:py-5 max-[425px]:px-3 max-[425px]:py-3
            shadow-sm backdrop-blur transition-opacity duration-300
            supports-[hover:hover]:opacity-100
          "
        >
          <h3 className="font-sans text-base font-medium md:text-[17px] max-[425px]:text-[15px]">
            {name}
          </h3>
          <div className="mt-3">
            <Button
              variant="secondary"
              size="sm"
              className="pointer-events-auto rounded-xl focus-visible:ring-2 focus-visible:ring-ring"
            >
              VIEW DETAILS →
            </Button>
          </div>
        </div>

        {/* Desktop hover overlay (hidden on touch) */}
        <div
          className="
            pointer-events-none absolute inset-x-4 bottom-4 md:inset-x-6
            max-[425px]:inset-x-2 max-[425px]:bottom-2
            translate-y-3 opacity-0 transition-all duration-300
            group-hover:translate-y-0 group-hover:opacity-100
            supports-[hover:none]:hidden
          "
        >
          <DetailsPanel
            name={name}
            type={type}
            rating={rating}
            pricePerNight={pricePerNight}
            size={size}
            description={description}
            amenities={amenities}
          />
        </div>

        {/* Touch: toggleable overlay + button (both inside image wrapper) */}
        {isTouch && (
          <>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-pressed={expanded}
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((v) => !v);
              }}
              className="
                pointer-events-auto absolute z-10
                bottom-5 right-8 md:bottom-5 md:right-8
                max-[425px]:bottom-3 max-[425px]:right-4
                rounded-xl border border-border/60 bg-background/70 backdrop-blur
                text-foreground hover:bg-muted
                focus-visible:ring-2 focus-visible:ring-ring
              "
            >
              {expanded ? "Hide" : "Info"}
            </Button>

            <div
              className={[
                "pointer-events-none absolute inset-x-4 bottom-4 md:inset-x-6",
                "max-[425px]:inset-x-2 max-[425px]:bottom-2",
                "transition-all duration-300",
                expanded ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              ].join(" ")}
            >
              <DetailsPanel
                name={name}
                type={type}
                rating={rating}
                pricePerNight={pricePerNight}
                size={size}
                description={description}
                amenities={amenities}
              />
            </div>
          </>
        )}
      </div>
    </article>
  );
}

/* ---------- Shared details panel (hover + touch) ---------- */
function DetailsPanel({
  name,
  type,
  rating,
  pricePerNight,
  size,
  description,
  amenities,
}: {
  name: string;
  type?: string;
  rating?: number;
  pricePerNight?: number;
  size?: string;
  description?: string;
  amenities: string[];
}) {
  const stars = Math.max(0, Math.min(5, Math.round(rating ?? 0)));
  return (
    <div
      className="
        max-h-[82%] sm:max-h-[88%] overflow-auto
        rounded-[20px] border border-border/70 bg-background/85
        px-6 py-6 md:px-6 md:py-6 max-[425px]:px-3 max-[425px]:py-3
        shadow backdrop-blur-md
      "
    >
      {/* Stars + type */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="text-[13px] leading-none text-primary max-[425px]:text-[12px]">
          {"★★★★★".slice(0, stars)}
          <span className="ml-2 text-[12px] text-foreground/80 max-[425px]:text-[11px]">
            ({(rating ?? 0).toFixed(1)})
          </span>
        </div>
        {type && (
          <span className="rounded-full border border-border/70 bg-muted/50 px-3 py-1 text-[12px] max-[425px]:px-2 max-[425px]:text-[11px]">
            {type}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-sans text-lg font-semibold md:text-xl max-[425px]:text-base">
        {name}
      </h3>

      {/* Price + size */}
      <div className="mt-2 flex flex-wrap items-baseline gap-4">
        {typeof pricePerNight === "number" && (
          <div className="font-sans text-2xl font-semibold text-foreground max-[425px]:text-xl">
            ${pricePerNight}
            <span className="align-super text-sm font-normal text-muted-foreground max-[425px]:text-xs">
              /Per Night
            </span>
          </div>
        )}
        {size && (
          <div className="font-sans text-sm text-muted-foreground max-[425px]:text-xs">
            📐 {size}
          </div>
        )}
      </div>

      {/* Description */}
      {description && (
        <p className="mt-3 font-sans text-sm text-muted-foreground max-[425px]:text-[13px]">
          {description}
        </p>
      )}

      {/* Amenities */}
      {amenities.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {amenities.slice(0, 8).map((a, i) => (
            <span
              key={`${a}-${i}`}
              className="
                rounded-full border border-border/70 bg-muted/50
                px-2.5 py-1 text-[12px] text-foreground/90
                max-[425px]:text-[11px] max-[425px]:px-2
              "
            >
              {a}
            </span>
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="mt-5">
        <Button
          variant="secondary"
          size="sm"
          className="pointer-events-auto rounded-xl focus-visible:ring-2 focus-visible:ring-ring"
        >
          VIEW DETAILS →
        </Button>
      </div>
    </div>
  );
}
