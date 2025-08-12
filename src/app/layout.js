import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { StoreProvider } from "@/context/StoreContext";
import Toasts from "@/components/Toasts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "E-Commerce App",
  description: "Demo store built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Global provider for cart and view state */}
        <StoreProvider>
          {/* Simple top nav */}
          <header className="sticky top-0 z-10 backdrop-blur bg-background/70 border-b border-black/10 dark:border-white/10">
            <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <Link href="/" className="font-semibold text-lg">Shop</Link>
              <div className="flex items-center gap-4">
                <Link href="/" className="hover:underline">Home</Link>
                <Link href="/cart" className="hover:underline">Cart</Link>
              </div>
            </nav>
          </header>
          <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
          <footer className="max-w-6xl mx-auto px-4 py-10 text-sm opacity-70">© Demo Store</footer>
          {/* Toasts portal */}
          <Toasts />
        </StoreProvider>
      </body>
    </html>
  );
}
