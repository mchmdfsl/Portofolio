import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mochamad Faisal | Web & Backend Developer",
  description:
    "Portfolio Mochamad Faisal, Web & Backend Developer. Selected projects, technical skills, experience, and education.",
  metadataBase: new URL("https://mchmdfsl.github.io"),
  openGraph: {
    title: "Mochamad Faisal | Web & Backend Developer",
    description: "Selected work, technical skills, and professional background.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}