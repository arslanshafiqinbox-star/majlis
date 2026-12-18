import type { Metadata } from "next";
import { Anton, Fraunces, Geist_Mono, Reem_Kufi, Work_Sans } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const body = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const serif = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  style: "italic",
  weight: "400",
});

const poster = Anton({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  style: "normal",
});

const kufi = Reem_Kufi({
  variable: "--font-kufi",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Majlis",
  description: "Discover gatherings. Keep a journal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${body.variable} ${geistMono.variable} ${serif.variable} ${poster.variable} ${kufi.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
