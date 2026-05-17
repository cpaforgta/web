import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sofia Smith CPA | Tax & Accounting Services in GTA",
    template: "%s | Sofia Smith CPA",
  },
  description:
    "Personal, professional accounting and tax services for GTA businesses and individuals. Sofia Smith, CPA, CMA, B.A.S. — serving York Region and Vaughan since 1997.",
  metadataBase: new URL("https://www.cpaforgta.ca"),
  openGraph: {
    siteName: "Sofia Smith CPA",
    type: "website",
    locale: "en_CA",
    images: [
      {
        url: "/Toronto_img_1_sm.jpg",
        width: 800,
        alt: "Sofia Smith CPA — Greater Toronto Area",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900" suppressHydrationWarning>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
