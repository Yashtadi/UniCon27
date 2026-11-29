import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  MotionProvider,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { DiplomaticEntranceProvider } from "@/components/motion/DiplomaticEntrance";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UniCon 2027 | MUNSoc PESU-ECC",
    template: "%s | UniCon 2027 — MUNSoc PESU-ECC",
  },
  description:
    "Official website of UniCon 2027, the flagship Model United Nations conference by MUNSoc PESU-ECC on February 6-7, 2027.",
  keywords: [
    "UniCon",
    "UniCon 2027",
    "MUNSoc",
    "PESU-ECC",
    "PES University",
    "Model United Nations",
    "Bengaluru MUN",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-cream text-charcoal"
        suppressHydrationWarning
      >
        <MotionProvider>
          <DiplomaticEntranceProvider>
            <ScrollProgressBar />
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </DiplomaticEntranceProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
