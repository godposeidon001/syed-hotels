import { getDb } from "@/lib/mongodb";
import { Document } from "mongodb";
import RoomCarousel, { RoomItem } from "../_components/RoomCarousel";

export const revalidate = 60;

export default async function RoomsPage() {
  const db = await getDb();
  const docs = await db
    .collection("rooms")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();

  const items: RoomItem[] = docs.map((d: Document) => ({
    id: String(d._id),
    image: (d.images?.[0] as string) || "/placeholder-room.jpg",
    name: d.name as string,
    type: d.type as string | undefined,
    pricePerNight: d.pricePerNight as number | undefined,
    size: d.size as string | undefined,
    amenities: (d.amenities as string[]) ?? [],
    description: d.description as string | undefined,
    rating: (d.rating as number | undefined) ?? 5,
    createdAt: (d.createdAt as string | Date | undefined) ?? null,
  }));

  return (
    <main className="mx-auto w-[min(1200px,95vw)] py-10">
      <header className="mb-8">
        <p className="font-sans text-xs uppercase tracking-[0.15em] text-secondary">
          Our Rooms
        </p>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Explore Comfort & Style
        </h1>
        <p className="mt-2 max-w-prose font-sans text-sm text-muted-foreground mb-18">
          Handpicked stays designed around luxury, calm, and convenience.
        </p>
      </header>

      <RoomCarousel rooms={items} />
    </main>
  );
}
