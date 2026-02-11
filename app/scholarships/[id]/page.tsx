import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getScholarshipById } from '@/lib/data/scholarships';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import {
    MapPin, GraduationCap, Calendar, Award, FileText,
    ExternalLink, CheckCircle, Clock, Globe, DollarSign
} from 'lucide-react';
import { formatDate, formatDeadline } from '@/lib/utils';

export default async function ScholarshipDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const scholarship = getScholarshipById(id);

    if (!scholarship) {
        notFound();
    }

    const { text: deadlineText, urgency } = formatDeadline(scholarship.deadline);

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/scholarships" className="inline-flex items-center gap-2 text-indigo-200 hover:text-white mb-4 transition-smooth">
                        ← Back to Scholarships
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        {scholarship.name}
                    </h1>
                    <p className="text-xl text-indigo-100">
                        {scholarship.university}
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Overview */}
                        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-4">
                            <h2 className="text-2xl font-bold text-white">Overview</h2>
                            <p className="text-slate-300 leading-relaxed">
                                {scholarship.description}
                            </p>

                            <div className="grid md:grid-cols-2 gap-4 pt-4">
                                <div className="flex items-center gap-3 bg-slate-900 p-4 rounded-lg border border-slate-700">
                                    <MapPin className="w-5 h-5 text-indigo-400" />
                                    <div>
                                        <div className="text-sm text-slate-400">Country</div>
                                        <div className="font-semibold text-white">{scholarship.country}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-900 p-4 rounded-lg border border-slate-700">
                                    <Globe className="w-5 h-5 text-indigo-400" />
                                    <div>
                                        <div className="text-sm text-slate-400">Region</div>
                                        <div className="font-semibold text-white">{scholarship.region}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-900 p-4 rounded-lg border border-slate-700">
                                    <GraduationCap className="w-5 h-5 text-indigo-400" />
                                    <div>
                                        <div className="text-sm text-slate-400">Degree Level</div>
                                        <div className="font-semibold text-white">
                                            {scholarship.eligibilityRequirements.degreeLevel}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-900 p-4 rounded-lg border border-slate-700">
                                    <Calendar className="w-5 h-5 text-indigo-400" />
                                    <div>
                                        <div className="text-sm text-slate-400">Deadline</div>
                                        <div className="font-semibold text-white">{formatDate(scholarship.deadline)}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Coverage */}
                        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-4">
                                <Award className="w-6 h-6 text-indigo-400" />
                                Scholarship Coverage
                            </h2>
                            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 mb-4">
                                <p className="text-lg font-semibold text-white mb-4">
                                    {scholarship.coverage.description}
                                </p>
                                <div className="grid md:grid-cols-2 gap-3">
                                    {[
                                        { label: 'Full Tuition', included: scholarship.coverage.tuition },
                                        { label: 'Monthly Stipend', included: scholarship.coverage.stipend },
                                        { label: 'Housing', included: scholarship.coverage.housing },
                                        { label: 'Travel Costs', included: scholarship.coverage.travel },
                                        { label: 'Health Insurance', included: scholarship.coverage.insurance },
                                    ].map((item) => (
                                        <div key={item.label} className="flex items-center gap-2">
                                            <CheckCircle className={`w-5 h-5 ${item.included ? 'text-green-300' : 'text-slate-500'}`} />
                                            <span className={item.included ? 'text-white' : 'text-slate-400'}>
                                                {item.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Eligibility */}
                        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white mb-4">Eligibility Requirements</h2>
                            <div className="space-y-4">
                                {scholarship.eligibilityRequirements.minGPA && (
                                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                        <h3 className="font-semibold text-white mb-2">Minimum GPA</h3>
                                        <p className="text-slate-300">
                                            {scholarship.eligibilityRequirements.minGPA} on a {scholarship.eligibilityRequirements.gpaScale || 4.0} scale
                                        </p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.countries && scholarship.eligibilityRequirements.countries.length > 0 && (
                                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                        <h3 className="font-semibold text-white mb-2">Eligible Countries</h3>
                                        <p className="text-slate-300">{scholarship.eligibilityRequirements.countries.join(', ')}</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.excludedCountries && scholarship.eligibilityRequirements.excludedCountries.length > 0 && (
                                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                        <h3 className="font-semibold text-white mb-2">Excluded Countries</h3>
                                        <p className="text-slate-300">{scholarship.eligibilityRequirements.excludedCountries.join(', ')}</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.languageRequirements && scholarship.eligibilityRequirements.languageRequirements.length > 0 && (
                                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                        <h3 className="font-semibold text-white mb-2">Language Requirements</h3>
                                        {scholarship.eligibilityRequirements.languageRequirements.map((langReq, idx) => (
                                            <div key={idx} className="mb-3 last:mb-0">
                                                <p className="text-slate-300 font-medium mb-1">{langReq.language}:</p>
                                                <ul className="list-disc list-inside text-slate-400 space-y-1">
                                                    {langReq.tests.map((test, testIdx) => (
                                                        <li key={testIdx}>
                                                            {test.name}: {test.minScore ? `Minimum ${test.minScore}` : 'No minimum specified'}
                                                            {test.required ? ' (Required)' : ' (Optional)'}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.workExperience && (
                                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                        <h3 className="font-semibold text-white mb-2">Work Experience</h3>
                                        <p className="text-slate-300">{scholarship.eligibilityRequirements.workExperience}</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.ageLimit && (
                                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                        <h3 className="font-semibold text-white mb-2">Age Limit</h3>
                                        <p className="text-slate-300">Maximum {scholarship.eligibilityRequirements.ageLimit} years old</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.otherCriteria && scholarship.eligibilityRequirements.otherCriteria.length > 0 && (
                                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                                        <h3 className="font-semibold text-white mb-2">Other Criteria</h3>
                                        <ul className="list-disc list-inside text-slate-300 space-y-1">
                                            {scholarship.eligibilityRequirements.otherCriteria.map((criteria, idx) => (
                                                <li key={idx}>{criteria}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Required Documents */}
                        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2 mb-4">
                                <FileText className="w-6 h-6 text-indigo-400" />
                                Required Documents
                            </h2>
                            <ul className="space-y-3">
                                {scholarship.requiredDocuments.map((doc, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-300">{doc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 border border-indigo-500 shadow-lg">
                            <div className="text-center">
                                <Clock className="w-12 h-12 text-white mx-auto mb-3" />
                                <div className="text-sm text-indigo-100 mb-1">Application Deadline</div>
                                <div className="text-2xl font-bold text-white mb-4">{deadlineText}</div>
                            </div>
                            <a href={scholarship.applicationUrl} target="_blank" rel="noopener noreferrer" className="block">
                                <Button variant="primary" size="lg" className="w-full bg-white text-indigo-600 hover:bg-indigo-50 gap-2 font-semibold">
                                    Apply Now <ExternalLink className="w-4 h-4" />
                                </Button>
                            </a>
                            <Link href="/chat" className="block mt-3">
                                <Button variant="outline" size="lg" className="w-full border-2 border-white text-white hover:bg-white/10 font-semibold">
                                    Ask AI Concierge
                                </Button>
                            </Link>
                        </div>

                        {/* Tags */}
                        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                            <h3 className="font-bold text-white mb-4">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {scholarship.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1.5 bg-indigo-600/20 text-indigo-300 text-sm rounded-lg font-medium border border-indigo-500/30"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Fields */}
                        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                            <h3 className="font-bold text-white mb-4">Fields of Study</h3>
                            <div className="space-y-2">
                                {scholarship.field.map((field) => (
                                    <div key={field} className="flex items-center gap-2">
                                        <GraduationCap className="w-4 h-4 text-indigo-400" />
                                        <span className="text-slate-300">{field}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
