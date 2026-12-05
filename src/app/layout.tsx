import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oyunfit – Uşaqlar üçün əyləncəli zəka və yaddaş oyunları",
  description:
    "Oyunfit: diqqət, yaddaş, vizual zəka, sözlü zəka və məntiq üzrə 46 təhsil oyunu, gündəlik plan və yaşıdlarla müqayisəli inkişaf hesabatı.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az">
      <body className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-amber-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
