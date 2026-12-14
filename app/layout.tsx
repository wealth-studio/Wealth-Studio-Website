import type { Metadata } from "next";
import "../styles.css";
import { SiteFrame } from "@/components/site-frame";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: { default: "Temitope Alaketu — Wealth Studio", template: "%s — Temitope Alaketu" },
  description: "Product design, web and software development, and quantity surveying by Temitope Alaketu in Nigeria.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://wealth-studio-website.vercel.app"),
  applicationName: "Wealth Studio",
  creator: "Temitope Alaketu",
  keywords: ["Temitope Alaketu", "Wealth Studio", "Product Designer", "Software Developer", "Quantity Surveyor", "Nigeria"],
  openGraph: {
    title: "Temitope Alaketu — Wealth Studio",
    description: "Product design, software development, and quantity surveying in Nigeria.",
    type: "website",
    locale: "en_NG",
    siteName: "Wealth Studio",
  },
  twitter: { card: "summary_large_image", title: "Temitope Alaketu — Wealth Studio", description: "Product design, software development, and quantity surveying." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /></head><body><SiteFrame footer={<SiteFooter />}>{children}</SiteFrame></body></html>;
}
