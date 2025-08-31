import type { Metadata } from "next";
import "./globals.css";

import CartProvider from './context/CartContext'

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Created with Next.JS, TailwindCSS & TypeScript --- V_1.0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <main className="bg-[#111] py-4 px-2 sm:px-4 min-h-screen text-white">
          <CartProvider>
            {children}
          </CartProvider>
        </main>
      </body>
    </html>
  );
}
