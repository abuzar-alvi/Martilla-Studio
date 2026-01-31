import { Poppins } from "next/font/google";
import "./globals.css";

// components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: '--font-poppins',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Gixel Studio - Design & Creative Services",
    template: "%s - Gixel Studio",
  },
  description: "Gixel Studio is a premier design studio specializing in logo design, stream overlays, emotes, and character art. Discover innovative and clean design solutions for your brand.",
  keywords: [
    "Logo Design",
    "Stream Overlays",
    "Twitch Emotes",
    "Character Art",
    "Animated Overlays",
    "Gaming Graphics",
    "Streaming Assets",
    "Gixel Studio",
    "Creative Services",
  ],
  authors: [{ name: "Gixel Studio" }],
  creator: "Gixel Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    title: "Gixel Studio - Design & Creative Services",
    description: "Gixel Studio is a premier design studio specializing in logo design, stream overlays, emotes, and character art. Discover innovative and clean design solutions for your brand.",
    siteName: "Gixel Studio",
    images: [
      {
        url: "/og/home.webp",
        width: 1200,
        height: 630,
        alt: "Gixel Studio Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gixel Studio - Design & Creative Services",
    description: "Gixel Studio is a premier design studio specializing in logo design, stream overlays, emotes, and character art. Discover innovative and clean design solutions for your brand.",
    images: ["/og/home.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className={poppins.variable} suppressHydrationWarning={true}>
        <Header />
        <StairTransition />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
};
