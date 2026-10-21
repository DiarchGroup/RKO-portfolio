import type { Metadata } from "next";
import { Outfit, Overpass_Mono, Unbounded } from "next/font/google";
import "./globals.css";

const display = Unbounded({ subsets: ["latin"], variable: "--font-display" });
const body = Outfit({ subsets: ["latin"], variable: "--font-body" });
const mono = Overpass_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Ranjan Kumarr Ojha | Founder & Chairman, Diarch Group",
  description:
    "Ranjan Kumarr Ojha is the Founder and Chairman of Diarch Group, a diversified conglomerate from Patna, Bihar spanning real estate, FMCG, quick commerce, export trade, technology and media.",
  keywords: ["Ranjan Kumarr Ojha", "Diarch Group", "Founder", "Chairman", "Entrepreneur", "Bihar", "Patna"],
  openGraph: {
    title: "Ranjan Kumarr Ojha | Founder & Chairman, Diarch Group",
    description: "Building trust. Creating growth. Transforming lives.",
    type: "profile",
    siteName: "Ranjan Kumarr Ojha",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
