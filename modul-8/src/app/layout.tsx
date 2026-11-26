import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Praktikum Pemrograman Web - Modul 8",
  description: "Implementasi Autentikasi & Proteksi Halaman Next.js 16 dengan MySQL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}