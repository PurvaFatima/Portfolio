import "./globals.css";
import { Anton } from "next/font/google";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "./components/footer";
import Navbar from "./components/navbar";

// Anton font
const anton = Anton({ subsets: ["latin"], weight: "400" });

// Geist fonts (optional)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Single metadata declaration
export const metadata = {
  title: "My Portfolio",
  description: "Personal portfolio built with React & Tailwind",
};

// Single RootLayout function
export default function RootLayout({ children }) {
  return (
    <html lang="en">
     <body className="min-h-screen flex flex-col">
        {/* Navbar at top */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Footer at bottom */}
        <Footer />
      </body>
    </html>
  );
}
