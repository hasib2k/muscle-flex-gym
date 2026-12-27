import type { Metadata, Viewport } from "next";
import { Russo_One, Urbanist } from "next/font/google";
import "./globals.css";

const head = Russo_One({ variable: "--font-head", weight: "400", subsets: ["latin"], display: "swap" });
const body = Urbanist({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  // absolute base so link previews (WhatsApp, Facebook) fetch the share image from the live site
  metadataBase: new URL("https://muscle-flex-gym.vercel.app"),
  title: "Muscle Flex Gym | Shahjadpur, Dhaka",
  description:
    "Muscle Flex Gym, Shahajadpur Eidgah Mosque Road, Dhaka: natural gains, strength training, CrossFit and boxing, with customized workout and diet plans and a free trainer. Up to 100% off admission till 10 January 2027.",
  icons: { icon: "/gym/logo-mark.png" },
  openGraph: {
    title: "Muscle Flex Gym | Shahjadpur, Dhaka",
    description: "Improve yourself naturally. Up to 100% off admission till 10 January 2027.",
    url: "/",
    siteName: "Muscle Flex Gym",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Muscle Flex Gym logo" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable} antialiased`}>{children}</body>
    </html>
  );
}
