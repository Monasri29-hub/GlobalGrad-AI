import React from 'react';
import Link from 'next/link';
import { Scholarship } from '@/types/scholarship';
import { formatDeadline, truncate } from '@/lib/utils';
import { Calendar, MapPin, GraduationCap, Award, ExternalLink, Sparkles } from 'lucide-react';

interface ScholarshipCardProps {
    scholarship: Scholarship;
    matchPercentage?: number;
    showMatchBadge?: boolean;
}

export function ScholarshipCard({
    scholarship,
    matchPercentage,
    showMatchBadge = false
}: ScholarshipCardProps) {
    const { text: deadlineText, urgency } = formatDeadline(scholarship.deadline);

    const urgencyColors = {
        high: 'bg-rose-500 text-white',
        medium: 'bg-amber-500 text-white',
        low: 'bg-slate-200 text-slate-700',
    };

    const matchColor = matchPercentage && matchPercentage >= 80
        ? 'bg-gradient-to-r from-emerald-500 to-green-500'
        : matchPercentage && matchPercentage >= 60
            ? 'bg-gradient-to-r from-indigo-500 to-purple-500'
            : 'bg-gradient-to-r from-slate-500 to-slate-600';

    return (
        <div className="group relative bg-slate-900 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/20 overflow-hidden">
            {/* Match Percentage Badge */}
            {showMatchBadge && matchPercentage !== undefined && (
                <div className="absolute top-4 right-4 z-10">
                    <div className={`${matchColor} px-3 py-1.5 rounded-full text-sm font-bold shadow-lg text-white`}>
                        {matchPercentage}% Match
                    </div>
                </div>
            )}

            {/* Gradient Header Bar */}
            <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

            <div className="p-6 space-y-4">
                {/* Header */}
                <div className="pr-20">
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-smooth line-clamp-2 mb-2">
                        {scholarship.name}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-400">
                        <GraduationCap className="w-4 h-4" />
                        <span className="font-medium text-sm">{scholarship.university}</span>
                    </div>
                </div>

                {/* Info Pills */}
                <div className="flex flex-wrap gap-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 rounded-full text-sm">
                        <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="font-medium text-slate-300">{scholarship.country}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 rounded-full text-sm">
                        <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                        <span className={`font-semibold ${urgency === 'high' ? 'text-rose-400' : urgency === 'medium' ? 'text-amber-400' : 'text-slate-300'}`}>
                            {deadlineText}
                        </span>
                    </div>
                </div>

                {/* Coverage Highlight */}
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100 p-4">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-2xl" />
                    <div className="relative flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                            <Award className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-indigo-900 mb-1">100% Full Scholarship</p>
                            <p className="text-xs text-indigo-700 leading-relaxed">
                                {truncate(scholarship.coverage.description, 80)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
                    {scholarship.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {scholarship.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="px-2.5 py-1 bg-slate-800 border border-slate-600 text-slate-300 text-xs rounded-lg font-medium hover:border-indigo-400 hover:text-indigo-400 transition-smooth"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
                <Link href={`/scholarships/${scholarship.id}`}>
                    <button className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-indigo-400 transition-smooth">
                        View Details →
                    </button>
                </Link>
                <a
                    href={scholarship.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all">
                        Apply Now
                        <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                </a>
            </div>
        </div>
    );
}
