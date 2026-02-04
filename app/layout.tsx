import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlobalGrad AI - Find 100% Full Scholarships for Master's Programs",
  description: "Discover prestigious Master's scholarships worldwide with AI-powered matching. Get personalized recommendations and application guidance from our AI Admissions Concierge.",
  keywords: "scholarships, master's degree, full scholarship, study abroad, Fulbright, Erasmus Mundus, DAAD, Chevening, AI matching",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Navigation Header */}
        <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-2 group">
                <div className="w-9 h-9 bg-gradient-indigo rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">✨</span>
                </div>
                <span className="text-xl font-bold text-white">
                  GlobalGrad AI
                </span>
              </Link>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center gap-8">
                <Link href="/scholarships" className="text-slate-300 hover:text-white transition-smooth font-medium">
                  Scholarships
                </Link>
                <Link href="/chat" className="text-slate-300 hover:text-white transition-smooth font-medium">
                  AI Concierge
                </Link>
                <Link href="/dashboard" className="text-slate-300 hover:text-white transition-smooth font-medium">
                  Dashboard
                </Link>
                <Link
                  href="/scholarships"
                  className="px-5 py-2.5 bg-gradient-indigo text-white rounded-lg font-medium shadow-lg hover:opacity-90 transition-smooth"
                >
                  Get Started
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-indigo rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">✨</span>
                  </div>
                  <span className="text-xl font-bold text-white">GlobalGrad AI</span>
                </div>
                <p className="text-slate-400 leading-relaxed mb-4">
                  Your AI-powered companion for finding and applying to 100% full-tuition Master's scholarships worldwide.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><Link href="/scholarships" className="text-slate-400 hover:text-indigo-400 transition-smooth">Browse Scholarships</Link></li>
                  <li><Link href="/chat" className="text-slate-400 hover:text-indigo-400 transition-smooth">AI Concierge</Link></li>
                  <li><Link href="/dashboard" className="text-slate-400 hover:text-indigo-400 transition-smooth">Dashboard</Link></li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="font-semibold text-white mb-4">Resources</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-smooth">About Us</a></li>
                  <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-smooth">Contact</a></li>
                  <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-smooth">Privacy Policy</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500">
              <p>© 2026 GlobalGrad AI. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
