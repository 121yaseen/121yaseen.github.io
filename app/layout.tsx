import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammed Yaseen | AI/ML Engineer",
  description:
    "Portfolio of Muhammed Yaseen - AI/ML engineer building agentic AI systems, GraphRAG pipelines, and real-time voice products.",
  icons: {
    icon: "/muhammed-yaseen-logo.svg",
    shortcut: "/muhammed-yaseen-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${syne.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
