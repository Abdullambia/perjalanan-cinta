import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingBackground from "@/components/FloatingBackground";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "For My Favorite Person 🌸",
  description: "A journey to your heart...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} relative min-h-screen antialiased text-gray-800 bg-[#24151a]`}>
        {/* 
          Catatan: Pastikan di FloatingBackground.tsx kamu sudah menghapus class 'bg-gradient-to-br...' 
          agar warna gelap romantis dari bg-[#24151a] di layout ini bisa terlihat.
        */}
        <FloatingBackground />
        
        {/* Konten Utama */}
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}