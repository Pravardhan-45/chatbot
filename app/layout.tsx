import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AstroMind — Your Space Exploration AI",
  description: "Chat with AstroMind, an expert AI astronomer. Explore black holes, planets, missions, and the mysteries of the universe.",
  keywords: ["space", "astronomy", "AI chatbot", "NASA", "planets", "black holes", "cosmos"],
  openGraph: {
    title: "AstroMind — Your Space Exploration AI",
    description: "Ask anything about the universe. Stars, galaxies, missions, black holes — AstroMind knows it all.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
