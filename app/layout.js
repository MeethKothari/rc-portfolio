import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFontBaste from "next/font/local";
import Navbar from "@/Components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baste = localFontBaste({
  src: "./fonts/baste.ttf",
  variable: "--font-baste",
  display: "swap",
});

export const metadata = {
  title: "Rishabh Computers",
  description: "Your IT Support Partner - Chennai",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${baste.variable} h-full antialiased`}
    >
      <body className="min-h-full ">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
