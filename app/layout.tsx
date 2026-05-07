import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { HardDrive } from "lucide-react"; // আইকন ইমপোর্ট
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// --- ১. মেটাডেটা সেটআপ ---
export const metadata: Metadata = {
  title: "VaultFlow | Smart File Vault",
  description: "Advanced SHA-256 Deduplication Storage System by Mahfuz Ahmed.",
};
// --- ৪. মেইন লেআউট ---
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-full flex flex-col bg-slate-50`}
      >
        <Navbar />
        {/* এখানে মেইন কন্টেন্ট লোড হবে */}
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}