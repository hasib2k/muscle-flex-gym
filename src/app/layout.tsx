import type { Metadata, Viewport } from "next";
import { Russo_One, Urbanist } from "next/font/google";
import "./globals.css";

const head = Russo_One({ variable: "--font-head", weight: "400", subsets: ["latin"], display: "swap" });
const body = Urbanist({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Muscle Flex Gym | Shahjadpur, Dhaka",
  description:
    "Muscle Flex Gym, Shahajadpur Eidgah Mosque Road, Dhaka: natural gains, strength training, CrossFit and boxing, with customized workout and diet plans and a free trainer. Up to 100% off admission till 10 January 2027.",
  icons: { icon: "/gym/logo-mark.png" },
  openGraph: {
    title: "Muscle Flex Gym | Shahjadpur, Dhaka",
    description: "Improve yourself naturally. Up to 100% off admission till 10 January 2027.",
    images: ["/gym/floor.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.variable} antialiased`}>{children}</body>
    </html>
  );
}
