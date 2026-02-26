import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Geonu Bae — Marketing Strategist & Builder",
  description:
    "Hands-on strategic leader passionate about crafting impactful user-centric products and implementing effective digital marketing strategies, with a strong command of SEO and data analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-gray-950 text-gray-50`}>
        {children}
      </body>
    </html>
  );
}
