import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aayush Bhadbhade — Software Engineer",
  description:
    "Portfolio of Aayush Bhadbhade, a Software Engineer passionate about AI and clean code. Building full-stack applications with React, FastAPI, and AI tools.",
  keywords: ["Aayush Bhadbhade", "Software Engineer", "React", "FastAPI", "AI", "Portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
