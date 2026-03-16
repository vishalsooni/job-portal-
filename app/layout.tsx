import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar"; // Ensure your file is named navbar.tsx in components folder

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JobHub | The Finest Job Portal",
  description: "Find your dream job or the perfect candidate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50`}
      >
        {/* Navbar yahan dalne se ye har page ke top par rahega */}
        <Navbar />

        {/* Iske andar aapke baaki saare pages load honge */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Aap chahein toh yahan ek Footer bhi add kar sakte hain baad mein */}
      </body>
    </html>
  );
}