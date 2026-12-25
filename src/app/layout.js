import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata = { title: "CaterPro", description: "Book catering for your events" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={inter.variable}>
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}

