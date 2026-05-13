import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlightViz — Interactive Flight Path Visualizer for Pilots",
  description: "Transform your pilot logbook data into stunning interactive maps and analytics. Visualize flight paths, analyze routes, and export professional reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="83f6071b-c4f0-4bdb-913a-ba697b7b67e3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
