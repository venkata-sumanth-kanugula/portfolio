import type { Metadata } from "next";
import { Orbitron, Exo_2 } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });
const exo2 = Exo_2({ subsets: ["latin"], variable: "--font-exo2" });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: `Portfolio of ${profile.name}, a ${profile.role} in ${profile.location} with 5+ years of experience in ${profile.stack}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${exo2.variable}`}>
      <body>{children}</body>
    </html>
  );
}
