import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticlesBackground } from "@/components/effects/ParticlesBackground";
import { CursorGlow } from "@/components/effects/CursorGlow";
import { cn } from "@/lib/utils";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nadeera Weerasinghe | Software Developer & Game Dev",
  description: "Premium portfolio of Nadeera Weerasinghe, a Software & Game Developer specializing in React, Unity, and modern web technologies.",
  keywords: ["Software Developer", "Game Developer", "Unity", "React", "Next.js", "Portfolio", "Nadeera Weerasinghe"],
  openGraph: {
    title: "Nadeera Weerasinghe | Software Developer",
    description: "Building premium digital experiences with modern technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn(outfit.className, "bg-background text-foreground antialiased overflow-x-hidden")}>
        <ParticlesBackground />
        <CursorGlow />
        <Navbar />
        <main className="min-h-screen relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
