import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhullar / Coach",
  description:
    "Personal fitness coaching by Love Bhullar — workouts, meals, check-ins, and progress in one calm app.",
};

export const viewport: Viewport = {
  themeColor: "#F3F3F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="canvas-mesh min-h-screen antialiased">{children}</body>
    </html>
  );
}
