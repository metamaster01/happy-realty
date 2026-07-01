import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { bebasNeue, inter } from "@/lib/fonts";
// import SmoothScrollProvider from "@/lib/Smoothscrollprovider";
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
  title: "Happy Realty - Find Your Dream Home",
  description: "Happy Realty is your trusted partner in finding the perfect home. Explore our listings and discover your dream property today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${inter.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
    
          {children}
    
      </body>
    </html>
  );
}
