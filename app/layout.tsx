import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { SiteHeader } from "./_components/site-header";
import Topbar from "./_components/topbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syed Hotels",
  description: "Hotel booking platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className=" min-h-dvh antialiased font-sans bg-background text-foreground">
        <ThemeProvider>
          <div className="page">
            <Topbar></Topbar>
          </div>
          <SiteHeader></SiteHeader>
          <div className="page">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
