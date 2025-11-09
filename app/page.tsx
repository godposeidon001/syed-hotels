import HeroCarousel from "@/app/_components/hero-carousel";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import * as React from "react";
import { FaStar } from "react-icons/fa";
import {
  LuGem,
  LuHeartHandshake,
  LuShieldCheck,
  LuUmbrella,
} from "react-icons/lu";
import { TiTick } from "react-icons/ti";
import RoomsPage from "./_components/room-view";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1600",
    subtitle: "UNIQUE PALACE & LUXURY HOTEL",
    title: "Your Next Luxurious Hotel",
    desc: "Credibly Generate Collaborative Synergy Before Backward Room Empower Revolutionary Infomediaries Magnetic.",
    button: "Explore Rooms",
    href: "/rooms",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?q=80&w=1600",
    subtitle: "EXPERIENCE COMFORT & STYLE",
    title: "Stay With Premium Comfort",
    desc: "Discover crafted interiors and breathtaking views designed to inspire serenity and sophistication.",
    button: "View Suites",
    href: "/rooms#suites",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1599304843532-5a8dff6d1ca8?q=80&w=1600",
    subtitle: "SEASIDE GETAWAY",
    title: "Wake Up to the Ocean Breeze",
    desc: "Relax and recharge with our exclusive oceanfront rooms and world-class service.",
    button: "Book Now",
    href: "/booking",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600",
    subtitle: "URBAN ELEGANCE",
    title: "Luxury in the Heart of the City",
    desc: "Enjoy high-end amenities and seamless hospitality for both business and leisure stays.",
    button: "Discover More",
    href: "/about",
  },
];

export default function Page() {
  return (
    <main>
      <HeroCarousel slides={slides} />

      {/* about section */}
      <div className="mt-10">
        <section className="bg-background text-foreground py-16 md:py-24 px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">
            <div className="relative flex w-full justify-center overflow-visible">
              <div className="relative w-full max-w-[520px] pb-24 lg:pb-28">
                <div className="relative overflow-hidden rounded-3xl shadow-xl">
                  <div className="relative h-[360px] w-full sm:h-[440px] md:h-[520px]">
                    <Image
                      src="https://images.unsplash.com/photo-1737530916785-f91994fcc7d1?q=80&w=1200"
                      alt="Luxury room at Syed Hotels"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 520px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="absolute -right-5 -top-6 z-20 rounded-2xl bg-primary px-4 py-3 text-center text-primary-foreground shadow-lg sm:px-5 sm:py-4 lg:bottom-70 lg:-right-[55px] lg:top-auto">
                  <span className="block font-sans text-2xl font-semibold leading-none sm:text-3xl">
                    30+
                  </span>
                  <span className="mt-1 block text-[10px] font-sans uppercase tracking-widest sm:text-xs">
                    Years
                  </span>
                  <span className="-mt-0.5 block text-[10px] font-sans uppercase tracking-widest sm:text-xs">
                    Experience
                  </span>
                </div>

                <div className="absolute bottom-8 left-1/2 z-10 w-36 -translate-x-1/2 overflow-hidden rounded-2xl border-4 border-background shadow-lg sm:bottom-10 sm:w-48 md:left-auto md:-bottom-6 md:-right-20 md:translate-x-0 md:w-60 lg:-bottom-8 lg:-right-18 lg:w-56">
                  <div className="relative aspect-4/3 w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800"
                      alt="Resort view"
                      fill
                      sizes="(max-width: 768px) 40vw, 240px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-8 md:bottom-0 left-6 z-30 lg:left-0 flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-background">
                      <Image
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="Guest"
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-background">
                      <Image
                        src="https://randomuser.me/api/portraits/women/22.jpg"
                        alt="Guest"
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-background">
                      <Image
                        src="https://randomuser.me/api/portraits/men/56.jpg"
                        alt="Guest"
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="text-sm">
                    <div className="flex gap-1 text-accent">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar key={i} aria-hidden />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                      100k+ Reviews
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-24 lg:mt-0">
              <p className="font-sans text-sm uppercase tracking-[0.2em] text-secondary">
                About Us
              </p>

              <h2 className="mt-3 max-w-xl font-serif text-3xl leading-snug text-primary sm:text-4xl lg:text-5xl">
                Effortlessly Simplifying Your Stays in Luxurious Resorts
              </h2>

              <p className="mt-5 max-w-2xl font-sans leading-relaxed text-foreground/80">
                Immerse yourself in luxury with stunning ocean views and beaches
                a few steps away. Enjoy elegant rooms and world-class service in
                destinations curated for serenity and sophistication.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center gap-3 rounded-xl border border-primary/15 bg-background px-6 py-3 shadow-sm transition-all hover:shadow-md">
                  <LuGem className="text-accent text-xl" aria-hidden />
                  <span className="font-sans font-medium text-foreground/90">
                    Luxury Services
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-primary/15 bg-background px-6 py-3 shadow-sm transition-all hover:shadow-md">
                  <LuShieldCheck className="text-accent text-xl" aria-hidden />
                  <span className="font-sans font-medium text-foreground/90">
                    Trusted Partners
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-x-8 gap-y-2 font-sans text-sm text-foreground/80 sm:grid-cols-2">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-accent" aria-hidden>
                      <TiTick />
                    </span>
                    Exclusive Deals & Discounts
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent" aria-hidden>
                      <TiTick />
                    </span>
                    Instant Online Booking System
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-accent" aria-hidden>
                      <TiTick />
                    </span>
                    Premium Oceanfront Rooms
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-accent" aria-hidden>
                      <TiTick />
                    </span>
                    24/7 Guest Support
                  </li>
                </ul>
              </div>

              <Button
                asChild
                size="lg"
                className="mt-10 rounded-[calc(var(--radius)+2px)] shadow-sm"
              >
                <a href="/about">Discover More →</a>
              </Button>
            </div>
          </div>
        </section>
      </div>

      {/* unique section */}
      <section className="bg-background text-foreground py-16 md:py-24">
        <div className="mx-auto w-full px-4">
          <div className="grid gap-y-10 lg:grid-cols-[320px_1fr_460px] lg:gap-x-10 xl:gap-x-12">
            <header className="lg:col-span-2">
              <p className="font-sans uppercase text-[13px] tracking-[0.15em] text-secondary flex items-center gap-4">
                How We Are Unique
                <span className="h-px w-16 bg-foreground/20" />
              </p>
              <h2 className="mt-3 font-serif text-primary text-[34px] sm:text-[40px] lg:text-[42px] leading-[1.15]">
                Take A Break At One Of The
                <br className="hidden md:block" /> World&apos;s Luxury Hotels.
              </h2>
            </header>

            <div className="lg:col-start-3 lg:row-start-1">
              <div className="overflow-hidden rounded-[26px] shadow-md">
                <div className="relative h-[260px] sm:h-[300px] lg:h-80 w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1640109478916-f445f8f19b11?q=80&w=1200"
                    alt="Luxury bedroom"
                    fill
                    sizes="(max-width:1024px) 100vw, 460px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <p className="mt-2 text-[12px] sm:text-[13px] text-muted-foreground">
                Breathtaking View Of Santa Giulia Resort.
              </p>
            </div>

            <div></div>

            <figure className="lg:col-start-1 lg:row-start-2 lg:-mt-[190px]">
              <div className="overflow-hidden rounded-[22px] shadow-md">
                <div className="relative h-[280px] sm:h-[300px] lg:h-[340px] w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1718071101959-34de414a0e0f?q=80&w=900"
                    alt="Resort interior"
                    fill
                    sizes="(max-width:1024px) 100vw, 320px"
                    className="object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-2 text-[12px] sm:text-[13px] text-muted-foreground">
                Young traveler relaxing by a tropical resort pool.
              </figcaption>
            </figure>

            <div className="lg:col-start-2 lg:row-start-2 self-start lg:-mt-[190px]">
              <p className="font-sans text-[15px] leading-relaxed text-foreground/80">
                Immerse yourself in luxury with stunning ocean views just steps
                away. Enjoy elegant rooms and world-class service at
                destinations curated for serenity and sophistication.
              </p>

              <div className="mt-6 space-y-6 lg:hidden xl:block">
                <div className="flex items-start gap-4">
                  <LuUmbrella
                    className="text-accent text-3xl shrink-0"
                    aria-hidden
                  />
                  <div>
                    <h4 className="font-sans text-lg font-medium text-primary">
                      Private Beach Access
                    </h4>
                    <p className="font-sans text-sm text-foreground/80">
                      Wake up to the sound of waves with your own secluded
                      shoreline.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <LuHeartHandshake
                    className="text-accent text-3xl shrink-0"
                    aria-hidden
                  />
                  <div>
                    <h4 className="font-sans text-lg font-medium text-primary">
                      Exclusive Wellness Retreats
                    </h4>
                    <p className="font-sans text-sm text-foreground/80">
                      Indulge in holistic spa therapies and guided yoga
                      sessions.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                asChild
                className="mt-6 rounded-[calc(var(--radius)+2px)] shadow-sm"
              >
                <a href="/rooms">Explore Now →</a>
              </Button>
            </div>

            <div className="lg:col-start-3 lg:row-start-2 flex flex-wrap items-start justify-start gap-8 lg:gap-12">
              <Stat label="Luxury Rooms" value="235+" />
              <div className="hidden h-10 w-px bg-foreground/15 sm:block" />
              <Stat label="Guest Rating" value="4.9+" />
              <div className="hidden h-10 w-px bg-foreground/15 sm:block" />
              <Stat label="Clients Happy" value="130k+" />
            </div>
          </div>
        </div>
      </section>

      {/* room section */}
      <RoomsPage></RoomsPage>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-left">
      <h3 className="font-sans text-3xl font-semibold text-primary">{value}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
