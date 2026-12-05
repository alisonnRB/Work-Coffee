import { Anybody, Inter } from "next/font/google";
import "./globals.css";

import Header from "@/components/header";
import Footer from "@/components/footer";

const anybody = Anybody({ subsets: ["latin"], variable: "--font-anybody" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: {
    default: "WorkCoffee — café para um bom trabalho",
    template: "%s | WorkCoffee",
  },
  description:
    "Cafeteria com um ambiente sereno e tranquilo para trabalhar, estudar e relaxar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${anybody.variable} ${inter.variable}`}>
      <body className="relative flex min-h-dvh flex-col overflow-x-clip font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
