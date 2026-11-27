import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "What Are The Odds? — Exposing Sportsbook Mathematics",
  description:
    "An educational tool that deconstructs sports betting parlays, exposes hidden vig/margin, and simulates long-term bankroll decay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
