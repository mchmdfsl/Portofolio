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
  title: "Mochamad Faisal | Calon Pengembang Perangkat Lunak",
  description:
    "Portofolio Mochamad Faisal, mahasiswa Teknik Informatika yang berfokus pada pengembangan web dan backend. Proyek, keahlian, pengalaman, dan pendidikan.",
  openGraph: {
    title: "Mochamad Faisal | Calon Pengembang Perangkat Lunak",
    description: "Proyek pilihan, keahlian teknis, dan latar belakang profesional.",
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