import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "MUSCLE GYM | Riyadh's Premier Fitness Destination",
  description:
    "Explore every muscle group in interactive 3D. Professional gym in Riyadh with expert trainers, premium equipment, and comprehensive exercise programs.",
  keywords: [
    "gym",
    "fitness",
    "Riyadh",
    "muscle",
    "workout",
    "exercise",
    "bodybuilding",
    "Saudi Arabia",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-dark-900 text-white`}
      >
        {children}
      </body>
    </html>
  );
}
