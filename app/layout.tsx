import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Quicksand, Dancing_Script } from "next/font/google"; // Import fonts
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Love-Link",
  description: "A special message for you",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${quicksand.variable} ${dancingScript.variable} antialiased bg-pink-50`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
