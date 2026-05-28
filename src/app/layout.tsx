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
  authors: [{ name: "Aayush Bhadbhade" }],
  openGraph: {
    title: "Aayush Bhadbhade — Software Engineer",
    description:
      "Building full-stack applications at the intersection of intelligent systems and great developer experience.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Aayush Bhadbhade — Software Engineer",
    description:
      "Building full-stack applications at the intersection of intelligent systems and great developer experience.",
  },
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
