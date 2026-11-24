import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import "./fonts.css";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "@/components/Common Components/Navbar";
import Footer from "@/components/Home Page Components/Footer";
import { ToastContainer } from "react-toastify";
import NavbarWrapper from "@/components/Common Components/NavbarWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maitri Global Education",
  description:
    "Explore international education opportunities with Maitri Global Education.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <NavbarWrapper />

        <main className="flex-1">{children}</main>

        <Footer />

        <ToastContainer
          position="top-center"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="dark"
          closeButton={false}
          style={{ width: "fit-content", minWidth: "auto" }}
          toastStyle={{ width: "fit-content" }}
        />
      </body>
    </html>
  );
}
