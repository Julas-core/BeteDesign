import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bete Design Room Redesign",
  description: "Upload a room, choose a style, and plan an AI-powered redesign flow."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

