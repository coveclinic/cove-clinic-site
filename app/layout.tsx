import type { Metadata } from "next";
import { Cormorant } from "next/font/google";
import { site } from "@/lib/content";
import { GiftVoucherPopup } from "@/components/GiftVoucherPopup";
import "./globals.css";

/** One face for everything: headings and body text alike. */
const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: site.titleTemplate },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <GiftVoucherPopup />
      </body>
    </html>
  );
}
