import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const description =
  "Official website of BADBEAT, Las Vegas DJ and founder of Techno Taco Tuesday. Watch the EDC Las Vegas 2026 set, listen to mixes and book.";

export const metadata: Metadata = {
  title: "BADBEAT | Las Vegas DJ",
  description,
  metadataBase: new URL("https://www.djbadbeat.com"),
  openGraph: { title: "BADBEAT", description, images: ["/edc-stage.jpg"], url: "/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="antialiased selection:bg-red selection:text-black">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
