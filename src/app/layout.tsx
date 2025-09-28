import type { ReactNode } from "react";
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BlogSpace | Personal Blog",
  description: "A clean personal blog built with Next.js 15 & Tailwind CSS 4",
};

const RootLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-white shadow sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">B</span>
              <span className="text-xl font-semibold">BlogSpace</span>
            </div>

            <ul className="flex gap-6 text-gray-700 font-medium">
              <li><Link href="/" className="hover:text-indigo-600">Home</Link></li>
              <li><Link href="/posts" className="hover:text-indigo-600">Posts</Link></li>
              <li><Link href="/about" className="hover:text-indigo-600">About</Link></li>
            </ul>
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-200 text-center p-6">
          <div className="max-w-6xl mx-auto">
            <p>© {new Date().getFullYear()} BlogSpace. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
