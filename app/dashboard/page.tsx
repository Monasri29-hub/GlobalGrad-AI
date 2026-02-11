'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { calculateProfileCompletion } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import {
    BookmarkPlus, Calendar, TrendingUp, MessageCircle,
    FileText, CheckCircle, Clock, AlertCircle, Sparkles, Target
} from 'lucide-react';

export default function DashboardPage() {
    const router = useRouter();
    const { user, isAuthenticated, isLoading } = useAuth();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center">
                <div className="text-white">Loading...</div>
            </div>
        );
    }

    const profileCompletion = user.profileCompletionPercentage || calculateProfileCompletion(user);

    // Mock data - in production, this would come from user's saved applications
    const savedScholarships = user.savedScholarships || [];

    const mockSavedScholarships = [
        { id: 'fulbright-usa', name: 'Fulbright Foreign Student Program', deadline: '2026-10-15', status: 'interested' },
        { id: 'erasmus-mundus', name: 'Erasmus Mundus Joint Master Degrees', deadline: '2027-01-15', status: 'preparing' },
        { id: 'daad-germany', name: 'DAAD Scholarships', deadline: '2026-08-31', status: 'applied' },
    ];

    const upcomingDeadlines = mockSavedScholarships
        .map(s => ({ ...s, daysLeft: Math.floor((new Date(s.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) }))
        .sort((a, b) => a.daysLeft - b.daysLeft);

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-display font-bold mb-2">
                        Welcome Back, {user.name}! 👋
                    </h1>
                    <p className="text-xl text-indigo-100">
                        Track your scholarship applications and stay on top of deadlines
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Profile Completion */}
                        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                            <div className="p-6 border-b border-slate-700">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                        <Target className="w-5 h-5 text-indigo-400" />
                                        Profile Completion
                                    </h2>
                                    <span className="text-sm text-slate-400">Get better matches!</span>
                                </div>
                            </div>
                            <div className="p-6">
                                {/* Progress Bar */}
                                <div className="mb-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-slate-300">Progress</span>
                                        <span className="text-sm font-bold text-indigo-400">{profileCompletion}%</span>
                                    </div>
                                    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                                            style={{ width: `${profileCompletion}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-3 mb-4">
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle className="w-4 h-4 text-green-400" />
                                        <span className="text-slate-300">Basic Info</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle className="w-4 h-4 text-green-400" />
                                        <span className="text-slate-300">Academic Details</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <AlertCircle className="w-4 h-4 text-amber-400" />
                                        <span className="text-slate-300">Test Scores</span>
                                    </div>
                                </div>

                                <Link href="/profile">
                                    <button className="px-4 py-2 bg-slate-700 border border-slate-600 text-slate-300 rounded-lg hover:border-indigo-500 hover:text-indigo-400 transition-all text-sm font-medium">
                                        Complete Your Profile
                                    </button>
                                </Link>
                            </div>
                        </div>

                        {/* Saved Scholarships */}
                        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                            <div className="p-6 border-b border-slate-700">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                        <BookmarkPlus className="w-5 h-5 text-indigo-400" />
                                        Saved Scholarships
                                    </h2>
                                    <Link href="/scholarships">
                                        <button className="text-sm text-slate-400 hover:text-indigo-400 transition-smooth">Browse More →</button>
                                    </Link>
                                </div>
                            </div>
                            <div className="p-6">
                                {savedScholarships.length === 0 ? (
                                    <div className="text-center py-8">
                                        <BookmarkPlus className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                                        <p className="text-slate-400 mb-4">You haven't saved any scholarships yet</p>
                                        <Link href="/scholarships">
                                            <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all">
                                                Explore Scholarships
                                            </button>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {mockSavedScholarships.map((scholarship) => (
                                            <div
                                                key={scholarship.id}
                                                className="flex items-center justify-between p-4 bg-slate-900 border border-slate-700 rounded-xl hover:border-indigo-500 transition-all"
                                            >
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-white mb-1">{scholarship.name}</h3>
                                                    <div className="flex items-center gap-4 text-sm text-slate-400">
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" />
                                                            {new Date(scholarship.deadline).toLocaleDateString()}
                                                        </span>
                                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${scholarship.status === 'applied' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                                                            scholarship.status === 'preparing' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                                                                'bg-slate-700 text-slate-300 border border-slate-600'
                                                            }`}>
                                                            {scholarship.status.charAt(0).toUpperCase() + scholarship.status.slice(1)}
                                                        </span>
                                                    </div>
                                                </div>
                                                <Link href={`/scholarships/${scholarship.id}`}>
                                                    <button className="px-4 py-2 bg-slate-700 border border-slate-600 text-slate-300 rounded-lg hover:border-indigo-500 hover:text-indigo-400 transition-all text-sm font-medium">
                                                        View
                                                    </button>
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                            <div className="p-6 border-b border-slate-700">
                                <h2 className="text-xl font-bold text-white">Quick Actions</h2>
                            </div>
                            <div className="p-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <Link href="/chat">
                                        <button className="w-full p-6 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-xl hover:shadow-indigo-500/20 transition-all text-left group">
                                            <MessageCircle className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                                            <h3 className="font-semibold text-lg mb-1">Ask AI Concierge</h3>
                                            <p className="text-sm text-indigo-100">Get personalized recommendations</p>
                                        </button>
                                    </Link>
                                    <Link href="/scholarships">
                                        <button className="w-full p-6 bg-gradient-to-br from-pink-600 to-rose-600 text-white rounded-xl hover:shadow-xl hover:shadow-pink-500/20 transition-all text-left group">
                                            <TrendingUp className="w-8 h-8 mb-3 group-hover:scale-110 transition-transform" />
                                            <h3 className="font-semibold text-lg mb-1">Find Matches</h3>
                                            <p className="text-sm text-pink-100">Discover top scholarship matches</p>
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Upcoming Deadlines */}
                        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                            <div className="p-6 border-b border-slate-700">
                                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-indigo-400" />
                                    Upcoming Deadlines
                                </h2>
                            </div>
                            <div className="p-6">
                                {upcomingDeadlines.length === 0 ? (
                                    <p className="text-sm text-slate-400 text-center py-4">No upcoming deadlines</p>
                                ) : (
                                    <div className="space-y-4">
                                        {upcomingDeadlines.map((item) => (
                                            <div key={item.id} className="pb-4 border-b border-slate-700 last:border-0">
                                                <div className="font-medium text-white text-sm mb-2">{item.name}</div>
                                                <div className="flex items-center justify-between text-xs">
                                                    <span className="text-slate-400">{new Date(item.deadline).toLocaleDateString()}</span>
                                                    <span className={`font-semibold px-2 py-1 rounded ${item.daysLeft <= 7 ? 'bg-red-500/20 text-red-400' :
                                                        item.daysLeft <= 30 ? 'bg-amber-500/20 text-amber-400' :
                                                            'bg-green-500/20 text-green-400'
                                                        }`}>
                                                        {item.daysLeft} days left
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                            <div className="p-6 border-b border-slate-700">
                                <h2 className="text-lg font-bold text-white">Your Stats</h2>
                            </div>
                            <div className="p-6">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-slate-400">Saved</span>
                                        <span className="text-3xl font-bold text-indigo-400">{mockSavedScholarships.length}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-slate-400">Applied</span>
                                        <span className="text-3xl font-bold text-green-400">
                                            {mockSavedScholarships.filter(s => s.status === 'applied').length}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-slate-400">In Progress</span>
                                        <span className="text-3xl font-bold text-amber-400">
                                            {mockSavedScholarships.filter(s => s.status === 'preparing').length}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tips */}
                        <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/30 rounded-2xl p-6">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Sparkles className="w-5 h-5 text-indigo-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white mb-2">Pro Tip</h3>
                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        Start preparing your documents early! Most scholarships require similar materials like SOP and recommendation letters.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
