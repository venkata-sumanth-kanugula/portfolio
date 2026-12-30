import type { Metadata } from "next";
import { Orbitron, Exo_2 } from "next/font/google";
import { education, profile } from "@/data/portfolio";
import "./globals.css";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });
const exo2 = Exo_2({ subsets: ["latin"], variable: "--font-exo2" });

const title = `${profile.name} | ${profile.role} (React, Next.js, Node.js)`;
const description = `${profile.role} in ${profile.location} with 5+ years of experience in ${profile.stack}. See selected work, experience and skills.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  authors: [{ name: profile.name, url: profile.site }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.site,
  sameAs: [profile.linkedin, profile.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: ["React.js", "Next.js", "Node.js", "Express.js", "TypeScript"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${exo2.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
