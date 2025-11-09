"use client";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import RoomCard from "./RoomCard";

export type RoomItem = {
  id: string;
  name: string;
  image: string;
  pricePerNight?: number;
  size?: string;
  rating?: number;
  type?: string;
  amenities?: string[];
  description?: string;
  createdAt?: string | Date | null;
};

export default function RoomCarousel({ rooms }: { rooms: RoomItem[] }) {
  return (
    <div className="relative">
      <Carousel
        opts={{ loop: true, align: "start", dragFree: false }}
        className="relative w-full"
      >
        <div className="absolute -top-12 right-0 z-10 flex items-center gap-2">
          <CarouselPrevious
            className="
              static size-9 rounded-full border border-border bg-background/80 backdrop-blur
              text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring
              shadow-sm
            "
          />
          <CarouselNext
            className="
              static size-9 rounded-full border border-border bg-background/80 backdrop-blur
              text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring
              shadow-sm
            "
          />
        </div>

        <CarouselContent>
          {rooms.map((r) => (
            <CarouselItem
              key={r.id}
              className="pl-4 md:pl-6 basis-[92%] sm:basis-[70%] md:basis-[60%] lg:basis-[48%] xl:basis-[45%]"
            >
              <RoomCard
                image={r.image}
                name={r.name}
                pricePerNight={r.pricePerNight}
                size={r.size}
                rating={r.rating}
                type={r.type}
                amenities={r.amenities}
                description={r.description}
                createdAt={r.createdAt ?? null}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
