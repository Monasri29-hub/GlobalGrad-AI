'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { updateUser, calculateProfileCompletion } from '@/lib/auth';
import { Button } from '@/components/ui/Button';
import {
    User, Globe, GraduationCap, Award, Target, CheckCircle, ArrowRight, ArrowLeft
} from 'lucide-react';

const DEGREE_LEVELS = ['Bachelor', 'Master', 'PhD'];
const GPA_SCALES = [4.0, 5.0, 10.0, 100];

export default function ProfilePage() {
    const router = useRouter();
    const { user, updateUserProfile, isAuthenticated } = useAuth();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        nationality: user?.nationality || '',
        fieldOfStudy: user?.fieldOfStudy || '',
        degreeLevel: user?.degreeLevel || 'Master',
        gpa: user?.gpa || '',
        gpaScale: user?.gpaScale || 4.0,
        workExperience: user?.workExperience || 0,
        targetCountries: user?.targetCountries || [],
        toeflScore: user?.toeflScore || '',
        ieltsScore: user?.ieltsScore || '',
        greScore: user?.greScore || '',
        gmatScore: user?.gmatScore || '',
    });

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    const handleChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleCountryToggle = (country: string) => {
        setFormData(prev => ({
            ...prev,
            targetCountries: prev.targetCountries.includes(country)
                ? prev.targetCountries.filter(c => c !== country)
                : [...prev.targetCountries, country]
        }));
    };

    const handleSubmit = () => {
        if (!user) return;

        const updates = {
            ...formData,
            gpa: formData.gpa ? parseFloat(formData.gpa as string) : undefined,
            toeflScore: formData.toeflScore ? parseInt(formData.toeflScore as string) : undefined,
            ieltsScore: formData.ieltsScore ? parseFloat(formData.ieltsScore as string) : undefined,
            greScore: formData.greScore ? parseInt(formData.greScore as string) : undefined,
            gmatScore: formData.gmatScore ? parseInt(formData.gmatScore as string) : undefined,
        };

        const updatedUser = updateUser(user.id, updates);
        if (updatedUser) {
            const completion = calculateProfileCompletion(updatedUser);
            updateUserProfile({
                ...updates,
                profileCompletionPercentage: completion,
                profileComplete: completion === 100,
            });
            router.push('/dashboard');
        }
    };

    const countries = [
        'United States', 'United Kingdom', 'Canada', 'Germany', 'France',
        'Netherlands', 'Sweden', 'Switzerland', 'Australia', 'Japan',
        'South Korea', 'China', 'Belgium', 'New Zealand'
    ];

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="min-h-screen bg-slate-900 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Complete Your Profile</h1>
                    <p className="text-slate-400">Help us find the perfect scholarships for you</p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between mb-2">
                        {[1, 2, 3, 4].map((s) => (
                            <div
                                key={s}
                                className={`flex items-center ${s < 4 ? 'flex-1' : ''}`}
                            >
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${s <= step
                                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                                            : 'bg-slate-700 text-slate-400'
                                        }`}
                                >
                                    {s < step ? <CheckCircle className="w-5 h-5" /> : s}
                                </div>
                                {s < 4 && (
                                    <div
                                        className={`h-1 flex-1 mx-2 ${s < step ? 'bg-indigo-600' : 'bg-slate-700'
                                            }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-xs text-slate-400">
                        <span>Basic</span>
                        <span>Academic</span>
                        <span>Tests</span>
                        <span>Preferences</span>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
                    {/* Step 1: Basic Info */}
                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Globe className="w-6 h-6 text-indigo-400" />
                                <h2 className="text-2xl font-bold text-white">Basic Information</h2>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Nationality
                                </label>
                                <input
                                    type="text"
                                    value={formData.nationality}
                                    onChange={(e) => handleChange('nationality', e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder="e.g., Indian, Chinese, Brazilian"
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 2: Academic Details */}
                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-6">
                                <GraduationCap className="w-6 h-6 text-indigo-400" />
                                <h2 className="text-2xl font-bold text-white">Academic Details</h2>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Field of Study
                                </label>
                                <input
                                    type="text"
                                    value={formData.fieldOfStudy}
                                    onChange={(e) => handleChange('fieldOfStudy', e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder="e.g., Computer Science, Business, Engineering"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Degree Level
                                </label>
                                <select
                                    value={formData.degreeLevel}
                                    onChange={(e) => handleChange('degreeLevel', e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                    {DEGREE_LEVELS.map(level => (
                                        <option key={level} value={level}>{level}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        GPA
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.gpa}
                                        onChange={(e) => handleChange('gpa', e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="3.5"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        GPA Scale
                                    </label>
                                    <select
                                        value={formData.gpaScale}
                                        onChange={(e) => handleChange('gpaScale', parseFloat(e.target.value))}
                                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    >
                                        {GPA_SCALES.map(scale => (
                                            <option key={scale} value={scale}>{scale}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Work Experience (years)
                                </label>
                                <input
                                    type="number"
                                    value={formData.workExperience}
                                    onChange={(e) => handleChange('workExperience', parseInt(e.target.value) || 0)}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder="0"
                                    min="0"
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 3: Test Scores */}
                    {step === 3 && (
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Award className="w-6 h-6 text-indigo-400" />
                                <h2 className="text-2xl font-bold text-white">Test Scores</h2>
                            </div>

                            <p className="text-slate-400 text-sm mb-4">
                                Enter your test scores (optional, but helps with better recommendations)
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        TOEFL Score
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.toeflScore}
                                        onChange={(e) => handleChange('toeflScore', e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="0-120"
                                        min="0"
                                        max="120"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        IELTS Score
                                    </label>
                                    <input
                                        type="number"
                                        step="0.5"
                                        value={formData.ieltsScore}
                                        onChange={(e) => handleChange('ieltsScore', e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="0-9"
                                        min="0"
                                        max="9"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        GRE Score
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.greScore}
                                        onChange={(e) => handleChange('greScore', e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="260-340"
                                        min="260"
                                        max="340"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        GMAT Score
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.gmatScore}
                                        onChange={(e) => handleChange('gmatScore', e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="200-800"
                                        min="200"
                                        max="800"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Preferences */}
                    {step === 4 && (
                        <div className="space-y-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Target className="w-6 h-6 text-indigo-400" />
                                <h2 className="text-2xl font-bold text-white">Target Countries</h2>
                            </div>

                            <p className="text-slate-400 text-sm mb-4">
                                Select the countries you're interested in studying
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                                {countries.map(country => (
                                    <button
                                        key={country}
                                        type="button"
                                        onClick={() => handleCountryToggle(country)}
                                        className={`px-4 py-3 rounded-lg border-2 transition-all text-left ${formData.targetCountries.includes(country)
                                                ? 'border-indigo-500 bg-indigo-500/20 text-white'
                                                : 'border-slate-600 bg-slate-700 text-slate-300 hover:border-slate-500'
                                            }`}
                                    >
                                        {country}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
                        {step > 1 && (
                            <Button
                                onClick={() => setStep(step - 1)}
                                className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Previous
                            </Button>
                        )}

                        {step < 4 ? (
                            <Button
                                onClick={() => setStep(step + 1)}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg ml-auto"
                            >
                                Next
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        ) : (
                            <Button
                                onClick={handleSubmit}
                                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg ml-auto"
                            >
                                <CheckCircle className="w-4 h-4" />
                                Complete Profile
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
