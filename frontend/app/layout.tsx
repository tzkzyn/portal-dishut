import type { Metadata } from "next";
import { Albert_Sans, Commissioner, Playfair_Display } from "next/font/google";
import "./globals.css";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-albert-sans",
});

const commissioner = Commissioner({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-commissioner",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair-display",
});

export const metadata: Metadata = {
  title: "Dinas Kehutanan Kabupaten — Portal Informasi & Produk Unggulan",
  description:
    "Portal informasi kehutanan daerah, konservasi sumber daya alam, dan pemasaran produk unggulan masyarakat desa hutan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${albertSans.variable} ${commissioner.variable} ${playfairDisplay.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-light-background text-light-on-surface font-sans">
        {children}
      </body>
    </html>
  );
}
