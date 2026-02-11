import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import Navigation from "@/components/Navigation";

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
        <AuthProvider>
          {/* Navigation Header */}
          <Navigation />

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
        </AuthProvider>
      </body>
    </html>
  );
}
