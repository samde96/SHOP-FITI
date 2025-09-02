import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import {ClerkProvider} from "@clerk/nextjs"

export const metadata: Metadata = {
  title: {
    template: "%s | Shopfiti",
    default: "Shopfiti online store",
  },

  description: "ShopFiti online store, your best online store for all your needs",
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body className="font-poppins antialiased">
        <NavBar />
        <div className="flex flex-col min-h-screen">
        <main>
        {children}
        </main>
        <Footer/>
        </div>
        
        </body>

    </html>
    </ClerkProvider>
  );
}
