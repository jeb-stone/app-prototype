import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dipae Stock Trading - Master the Markets with Discipline, Patience & Emotional Control",
  description: "Learn professional stock trading with the Dipae Method. Master discipline, patience, and emotional control to achieve consistent trading results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-white text-gray-900`}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
