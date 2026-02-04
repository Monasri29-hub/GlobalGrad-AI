'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ScholarshipCard } from '@/components/ScholarshipCard';
import { getAllScholarships } from '@/lib/data/scholarships';
import { Search, Sparkles, Globe, Target, TrendingUp, MessageCircle, ArrowRight, CheckCircle, Command } from 'lucide-react';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSpeechBubble, setShowSpeechBubble] = useState(true);
  const scholarships = getAllScholarships();
  const featuredScholarships = scholarships.slice(0, 3);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSpeechBubble(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section - Dark Navy with Mesh Gradients */}
      <section className="relative bg-mesh-gradient text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center space-y-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/20">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-slate-200">AI-Powered Scholarship Matching</span>
            </div>

            {/* Main Heading with Gradient */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight heading-premium">
              Your Gateway to
              <br />
              <span className="text-gradient-primary">
                100% Full Scholarships
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
              Discover prestigious Master's scholarships worldwide. Let our AI Admissions Concierge guide you through every step of your journey.
            </p>

            {/* Floating Command-Style Search Bar */}
            <div className="max-w-3xl mx-auto mt-12">
              <div className="relative group glass-command-bar rounded-2xl p-1.5 shadow-2xl">
                <div className="flex items-center gap-3 px-4 py-3">
                  <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Search scholarships by country, field, or university..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-white placeholder-slate-400 outline-none text-lg"
                  />
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-lg text-slate-400 text-sm font-medium">
                    <Command className="w-3.5 h-3.5" />
                    <span>K</span>
                  </div>
                </div>
              </div>

              {/* Country Chips */}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {['USA', 'UK', 'Germany', 'Canada', 'Australia'].map((country) => (
                  <button
                    key={country}
                    className="country-chip"
                  >
                    {country}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
              <Link href="/scholarships">
                <Button
                  size="lg"
                  className="bg-gradient-indigo text-white hover:opacity-90 shadow-xl glow-on-hover gap-2 px-8"
                >
                  Browse Scholarships <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/chat">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 gap-2 px-8"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat with AI Concierge
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 border-t border-white/10">
              <div>
                <div className="text-4xl font-bold">{scholarships.length}+</div>
                <div className="text-slate-400 text-sm mt-1">Scholarships</div>
              </div>
              <div>
                <div className="text-4xl font-bold">100%</div>
                <div className="text-slate-400 text-sm mt-1">Full Coverage</div>
              </div>
              <div>
                <div className="text-4xl font-bold">50+</div>
                <div className="text-slate-400 text-sm mt-1">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Bento Grid */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              Why Choose GlobalGrad AI?
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              We've revolutionized the scholarship search process with cutting-edge AI technology
            </p>
          </div>

          {/* Bento Box Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 - Larger Card */}
            <div className="lg:col-span-2 group bg-slate-800 rounded-3xl p-10 border border-slate-700 hover:border-indigo-500 transition-all hover:shadow-xl hover:shadow-indigo-500/20">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white mb-3">Smart Matching Algorithm</h3>
                  <p className="text-lg text-slate-300 leading-relaxed mb-4">
                    Our AI analyzes your profile across 5 key dimensions and ranks scholarships by eligibility percentage, saving you hours of research.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-slate-700 border border-indigo-500 rounded-full text-sm font-medium text-indigo-400">Field Match 30%</span>
                    <span className="px-3 py-1 bg-slate-700 border border-indigo-500 rounded-full text-sm font-medium text-indigo-400">Country 25%</span>
                    <span className="px-3 py-1 bg-slate-700 border border-indigo-500 rounded-full text-sm font-medium text-indigo-400">GPA 20%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-pink-500 transition-all hover:shadow-xl hover:shadow-pink-500/20">
              <div className="w-14 h-14 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">AI Concierge</h3>
              <p className="text-slate-300 leading-relaxed">
                Chat with our AI assistant for personalized recommendations, document checklists, and application guidance 24/7.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-amber-500 transition-all hover:shadow-xl hover:shadow-amber-500/20">
              <div className="w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Track Progress</h3>
              <p className="text-slate-300 leading-relaxed">
                Manage all applications in one intuitive dashboard and never miss a deadline with smart notifications.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="lg:col-span-2 group bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-blue-500 transition-all hover:shadow-xl hover:shadow-blue-500/20">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Globe className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Global Coverage</h3>
              <p className="text-slate-300 leading-relaxed">
                Access scholarships from 50+ countries including Fulbright, Erasmus Mundus, DAAD, Chevening, and more prestigious programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Scholarships */}
      <section className="py-24 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4" />
                Top Picks
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-3">
                Featured Scholarships
              </h2>
              <p className="text-xl text-slate-400">
                Explore some of the most prestigious opportunities worldwide
              </p>
            </div>
            <Link href="/scholarships">
              <button className="inline-flex items-center gap-2 px-6 py-3 border-2 border-slate-600 text-slate-300 rounded-lg font-medium hover:border-indigo-400 hover:text-indigo-400 transition-smooth">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredScholarships.map((scholarship) => (
              <ScholarshipCard
                key={scholarship.id}
                scholarship={scholarship}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
              Simple Process
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Your journey to a full scholarship in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Lines */}
            <div className="hidden md:block absolute top-24 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-indigo-200 via-pink-200 to-amber-200" style={{ width: 'calc(66.666% - 8rem)', left: 'calc(16.666% + 4rem)' }} />

            {[
              {
                step: '01',
                title: 'Create Your Profile',
                description: 'Tell us about your academic background, test scores, and preferences',
                icon: Globe,
                color: 'from-indigo-500 to-purple-500',
                bgColor: 'from-indigo-50 to-purple-50',
                borderColor: 'border-indigo-200'
              },
              {
                step: '02',
                title: 'Get Matched',
                description: 'Our AI analyzes thousands of scholarships and shows you the best matches',
                icon: Target,
                color: 'from-pink-500 to-rose-500',
                bgColor: 'from-pink-50 to-rose-50',
                borderColor: 'border-pink-200'
              },
              {
                step: '03',
                title: 'Apply with Confidence',
                description: 'Use our AI Concierge to prepare documents and submit applications',
                icon: CheckCircle,
                color: 'from-amber-500 to-orange-500',
                bgColor: 'from-amber-50 to-orange-50',
                borderColor: 'border-amber-200'
              }
            ].map((item, index) => (
              <div key={index} className={`relative bg-gradient-to-br ${item.bgColor} border ${item.borderColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group`}>
                {/* Step Number Badge */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${item.color} text-white rounded-xl text-xl font-bold mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  {item.step}
                </div>

                {/* Icon */}
                <div className="mb-6">
                  <item.icon className="w-12 h-12 text-slate-700" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-700 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/chat">
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl hover:from-indigo-700 hover:to-purple-700 transition-all">
                <Sparkles className="w-5 h-5" />
                Start Your Journey Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-mesh-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Find Your Perfect Scholarship?
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Join thousands of students who have discovered their dream scholarships with GlobalGrad AI
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/scholarships">
              <Button size="lg" className="bg-white text-indigo-600 hover:bg-slate-100 shadow-xl gap-2 px-8">
                Explore Scholarships <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/chat">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 gap-2 px-8">
                <MessageCircle className="w-5 h-5" />
                Talk to AI Concierge
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <Link href="/chat">
        <div className="fab">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
      </Link>

      {/* Speech Bubble */}
      {showSpeechBubble && (
        <div className="speech-bubble">
          Ask me about Fulbright 2026! 💡
        </div>
      )}
    </div>
  );
}
