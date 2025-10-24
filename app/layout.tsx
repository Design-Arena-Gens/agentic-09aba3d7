import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Divinoft Developers | Full Stack Web Development Services in Salem, Tamil Nadu",
  description: "Leading web development company in Salem, Tamil Nadu offering A-Z web solutions including Python, Django, MERN stack development, design to code, web hosting, redesign, redevelopment, and SEO services across India.",
  keywords: "web development Salem, full stack development Tamil Nadu, Python Django development India, MERN stack development, web design Salem, web hosting India, SEO services Tamil Nadu, website redesign, web development company India",
  authors: [{ name: "Divinoft Developers" }],
  openGraph: {
    title: "Divinoft Developers | Full Stack Web Development Services",
    description: "Professional web development services using Python, Django, and MERN stack. Based in Salem, Tamil Nadu, serving clients across India.",
    type: "website",
    locale: "en_IN",
    siteName: "Divinoft Developers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Divinoft Developers | Full Stack Web Development Services",
    description: "Professional web development services using Python, Django, and MERN stack.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
