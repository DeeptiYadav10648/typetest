import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeTest — Your fingers are your superpower",
  description:
    "Race, explore, and compete in a typing-powered game universe. Every keystroke moves you forward.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
