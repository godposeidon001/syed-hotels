"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ModeToggle } from "./mode-toggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Pages", href: "/pages" },
  { label: "Rooms & Suites", href: "/rooms" },
  { label: "News", href: "/news" },
  { label: "Contact Us", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 inset-x-0 z-50
        border-border bg-background text-foreground
        supports-backdrop-filter:bg-background/80 backdrop-blur"
    >
      <div className="page">
        <div className="mx-auto ">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2 md:hidden">
              <MobileNav />
              <Brand />
            </div>

            <div className="hidden md:flex">
              <Brand />
            </div>

            <nav className="hidden md:flex">
              <NavigationMenu>
                <NavigationMenuList className="gap-1">
                  {navItems.map((item) => (
                    <NavigationMenuItem key={item.href}>
                      <NavigationMenuLink
                        asChild
                        className={navigationMenuTriggerStyle()}
                      >
                        <Link
                          href={item.href}
                          className={[
                            "px-3",
                            "data-[active=true]:bg-secondary data-[active=true]:text-secondary-foreground",
                            "hover:bg-muted hover:text-foreground/90",
                          ].join(" ")}
                          data-active={isActive(item.href)}
                          aria-current={
                            isActive(item.href) ? "page" : undefined
                          }
                        >
                          {item.label}
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </nav>

            <div className="ml-auto md:ml-0 flex items-center gap-2">
              <Button
                asChild
                className="rounded-[calc(var(--radius)+2px)] shadow-sm"
              >
                <Link href="/login">Login</Link>
              </Button>
              <ModeToggle></ModeToggle>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Brand() {
  return (
    <Link
      href="/"
      className="font-sans text-base font-semibold tracking-wide text-foreground hover:text-foreground/80"
      aria-label="Syed Hotels - Home"
    >
      Syed Hotels
    </Link>
  );
}

function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-[calc(var(--radius)+2px)] hover:bg-muted"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[85vw] max-w-sm bg-background text-foreground"
      >
        <SheetHeader>
          <SheetTitle className="text-left">Menu</SheetTitle>
        </SheetHeader>
        <div className="mt-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted hover:text-foreground/90"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
