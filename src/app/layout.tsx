import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Play Ludo Online And Earn Money | Apnaa Ludo",

  description:
    "Ludo : Apna Ludo - Ludo is a multiplayer board game that can be played by 2, 3 or 4 players. Enjoy online ludo matches with friends and family, smooth gameplay, exciting challenges, and real entertainment anytime.",

  keywords: [
    "apnaa ludo",
    "apna ludo",
    "play ludo online",
    "earn money ludo",
    "online ludo",
    "ludo game",
    "ludo multiplayer",
    "ludo board game",
    "ludo live",
    "play with friends",
    "mobile ludo game",
    "real players ludo",
    "ludo app",
    "ludo download",
    "board games",
    "online board games",
    "gametion ludo",
    "ludo india",
    "ludo gaming",
    "apnaa ludo apk",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
