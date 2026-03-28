import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MS Traders | Premium Women's Clothing",
  description:
    "Discover the finest collection of women's clothing at MS Traders — from traditional Indian sarees, suits & lehengas to modern Western dresses. ISO 9001:2015 certified. Based in Jalandhar, Punjab.",
  keywords:
    "women clothing, sarees, salwar suits, lehengas, kurtis, western wear, ladies garments, Jalandhar, Punjab, MS Traders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased scroll-smooth overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <Navbar />
        <div className="flex-1 overflow-x-hidden">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
