"use client";

import Image from "next/image";

type RoomCardProps = {
  image: string;
  name: string;
  type?: string;
  pricePerNight?: number;
  size?: string;
  amenities?: string[];
  description?: string;
  rating?: number;
  createdAt?: string | Date | null;
};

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
  const stars = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <article
      className="
        group relative overflow-hidden rounded-[28px]
        border border-border bg-card text-card-foreground shadow-sm
      "
    >
      <div className="relative h-[300px] sm:h-[340px] md:h-[380px] lg:h-[420px]">
        <Image
          src={image || "/placeholder-room.jpg"}
          alt={name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          priority={false}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 via-background/10 to-transparent dark:from-background/45 dark:via-background/15" />
      </div>

      <div
        className="
          pointer-events-none absolute inset-x-4 md:inset-x-6 bottom-4
          rounded-[20px] border border-border/60
          bg-background/70 backdrop-blur px-5 py-4 shadow-sm
          transition-opacity duration-300
          supports-[hover:hover]:opacity-100
        "
      >
        <h3 className="text-base md:text-[17px] font-medium">{name}</h3>
        <div className="mt-3">
          <button
            className="
              pointer-events-auto rounded-xl border border-border/60
              bg-muted/40 px-4 py-2 text-sm font-medium
              hover:bg-muted/60 active:brightness-95
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
            "
          >
            VIEW DETAILS →
          </button>
        </div>
      </div>

      <div
        className="
          pointer-events-none absolute inset-x-4 md:inset-x-6 bottom-4
          translate-y-3 opacity-0
          transition-all duration-300
          group-hover:translate-y-0 group-hover:opacity-100
          supports-[hover:none]:hidden
        "
      >
        <div
          className="
            max-h-[85%] overflow-hidden rounded-[20px] border border-border/70
            bg-background/80 px-6 py-6 shadow backdrop-blur-md
          "
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="text-[13px] leading-none text-primary">
              {"★★★★★".slice(0, stars)}
              <span className="ml-2 text-[12px] text-foreground/80">
                ({rating.toFixed(1)})
              </span>
            </div>
            {type && (
              <span className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-[12px]">
                {type}
              </span>
            )}
          </div>

          <h3 className="text-lg md:text-xl font-semibold">{name}</h3>

          <div className="mt-2 flex flex-wrap items-baseline gap-4">
            {typeof pricePerNight === "number" && (
              <div className="text-2xl font-semibold text-foreground">
                ${pricePerNight}
                <span className="align-super text-sm font-normal text-muted-foreground">
                  /Per Night
                </span>
              </div>
            )}
            {size && (
              <div className="text-sm text-muted-foreground">📐 {size}</div>
            )}
          </div>

          {description && (
            <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">
              {description}
            </p>
          )}

          {amenities.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {amenities.slice(0, 6).map((a, i) => (
                <span
                  key={`${a}-${i}`}
                  className="rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 text-[12px] text-foreground/90"
                >
                  {a}
                </span>
              ))}
            </div>
          )}

          <div className="mt-5">
            <button
              className="
                pointer-events-auto rounded-xl border border-border/60
                bg-muted/40 px-4 py-2 text-sm font-medium
                hover:bg-muted/60 active:brightness-95
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
              "
            >
              VIEW DETAILS →
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
