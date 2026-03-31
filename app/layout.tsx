import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "InsightBlog",
  description: "Next generation blogging platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground min-h-screen relative selection:bg-primary/30 selection:text-white`}
      >
        <div className="bg-noise"></div>
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
