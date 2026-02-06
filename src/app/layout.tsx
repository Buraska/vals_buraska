import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vals | Экскурсии, туры и праздники в Эстонии",
  description: "Экскурсии, мастер-классы, авторские туры, лагеря и праздники для детей и взрослых. Таллин и Эстония.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={nunito.variable}>
      <body className="min-h-screen bg-white font-sans antialiased text-stone-800">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
