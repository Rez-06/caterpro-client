import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chat from "@/components/Chat";
import Motion from "@/components/Motion";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["600"], variable: "--font-cormorant" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
export const metadata = { title: "CaterPro", description: "Banquet and event catering" };

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning lang="en" data-theme="royal" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans">
        <Motion><Navbar /><main className="min-h-screen">{children}</main><Footer /><Chat /></Motion>
        <Toaster />
      </body>
    </html>
  );
}


