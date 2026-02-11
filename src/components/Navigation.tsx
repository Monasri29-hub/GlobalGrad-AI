'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, User } from 'lucide-react';

export default function Navigation() {
    const pathname = usePathname();
    const router = useRouter();
    const { user, isAuthenticated, logout } = useAuth();

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    // Don't show navigation on login/signup pages
    if (pathname === '/login' || pathname === '/signup') {
        return null;
    }

    return (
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
                    <div className="hidden md:flex items-center gap-6">
                        <Link href="/scholarships" className="text-slate-300 hover:text-white transition-smooth font-medium">
                            Scholarships
                        </Link>
                        <Link href="/chat" className="text-slate-300 hover:text-white transition-smooth font-medium">
                            AI Concierge
                        </Link>

                        {isAuthenticated ? (
                            <>
                                <Link href="/dashboard" className="text-slate-300 hover:text-white transition-smooth font-medium">
                                    Dashboard
                                </Link>
                                <Link href="/profile" className="text-slate-300 hover:text-white transition-smooth font-medium flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    {user?.name || 'Profile'}
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 px-4 py-2 text-slate-300 hover:text-white transition-smooth font-medium"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-slate-300 hover:text-white transition-smooth font-medium"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    className="px-5 py-2.5 bg-gradient-indigo text-white rounded-lg font-medium shadow-lg hover:opacity-90 transition-smooth"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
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
    );
}
