import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Yash Shinde | Full-Stack Developer (AI/ML)",
  description: "Portfolio of Yash Shinde: full-stack apps with LLM and computer-vision features.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Space+Grotesk:wght@400;500&family=Space+Mono&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
