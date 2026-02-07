import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Carlos Miguel V. Bautista - Portfolio",
  description: "Personal portfolio of Carlos Miguel V. Bautista - Developer, DJ, and Music Producer. Explore my projects, DJ services, music production, and creative skills.",
  keywords: ["Portfolio", "Web Developer", "DJ", "Music Producer", "Carlos Bautista", "React", "Next.js", "Full Stack"],
  authors: [{ name: "Carlos Miguel V. Bautista" }],
  openGraph: {
    title: "Carlos Miguel V. Bautista - Portfolio",
    description: "Developer, DJ, and Music Producer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carlos Miguel V. Bautista - Portfolio",
    description: "Developer, DJ, and Music Producer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning style={{ backgroundColor: '#000000', color: '#ffffff' }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ backgroundColor: '#000000', color: '#ffffff' }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
