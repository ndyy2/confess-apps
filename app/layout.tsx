import type { Metadata } from "next";
import { Quicksand, Dancing_Script, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HeartWhisper - Share Your Heart's Secret",
  description: "Create personalized love confessions and share them with a special link. A modern, playful, and elegant way to express your feelings.",
  keywords: ["love confession", "romantic", "share feelings", "love letter", "digital confession"],
  openGraph: {
    title: "HeartWhisper - Share Your Heart's Secret",
    description: "Create personalized love confessions and share them with a special link.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${quicksand.variable} ${dancingScript.variable} ${inter.variable} ${playfair.variable} antialiased bg-pink-50`}
      >
        {children}
      </body>
    </html>
  );
}
