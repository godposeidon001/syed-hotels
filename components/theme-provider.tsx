"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import * as React from "react";

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"      // ✅ initialize from OS
      enableSystem               // ✅ allow system detection
      disableTransitionOnChange  // nice UX when switching
      storageKey="syed-hotels-theme" // optional: custom key
      themes={["light", "dark"]}     // optional: limit to these
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
