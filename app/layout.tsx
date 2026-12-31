import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yantso.com"),
  title: {
    default: "Yaniv Tsoref | Product manager, designer and builder",
    template: "%s | Yaniv Tsoref",
  },
  description:
    "Yaniv Tsoref is a product manager, designer and builder with 18 years in product design. Available now, remote from Portugal.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Yaniv Tsoref | Product manager, designer and builder",
    description:
      "Yaniv Tsoref is a product manager, designer and builder with 18 years in product design. Available now, remote from Portugal.",
    url: "https://www.yantso.com",
    siteName: "Yaniv Tsoref",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "I’m Yaniv Tsoref. I plan, design and build digital products.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yaniv Tsoref | Product manager, designer and builder",
    description:
      "Yaniv Tsoref is a product manager, designer and builder with 18 years in product design. Available now, remote from Portugal.",
    images: ["/opengraph-image"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
