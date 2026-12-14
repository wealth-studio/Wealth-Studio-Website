import type { Metadata } from "next";
import "../styles.css";
import { DM_Sans, Manrope } from "next/font/google";

const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const displayFont = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "Wealth Studio — Design. Build. Deliver.",
  description: "Product design, software development, and quantity surveying for practical real-world solutions.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "Wealth Studio — Design. Build. Deliver.",
    description: "A multidisciplinary practice connecting digital products, software, and the built environment.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${bodyFont.variable} ${displayFont.variable}`}>{children}</body></html>;
}
