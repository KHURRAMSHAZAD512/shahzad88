import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Shine Site",
  description: "Stylish and Shining Next.js site",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-blue-200 text-gray-900 font-sans">

        {/* Navbar */}
        <nav className="backdrop-blur-lg bg-white/30 border-b border-white/40 shadow-md sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="font-extrabold text-xl text-purple-800 drop-shadow">✨ ShineSite</h1>
            <div className="space-x-6 font-medium text-gray-800">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        {/* Main */}
        <main className="flex-grow container mx-auto px-6 py-10">{children}</main>

        {/* Footer */}
        <footer className="backdrop-blur-md bg-white/40 border-t border-white/30 text-center py-4 shadow-inner text-gray-800 font-medium">
          <p>© {new Date().getFullYear()} ShineSite. All Rights Reserved 🌸</p>
        </footer>

      </body>
    </html>
  );
}
