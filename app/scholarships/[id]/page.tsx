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

export default function ScholarshipDetailPage({ params }: { params: { id: string } }) {
    const scholarship = getScholarshipById(params.id);

    if (!scholarship) {
        notFound();
    }

    const { text: deadlineText, urgency } = formatDeadline(scholarship.deadline);

    return (
        <div className="min-h-screen bg-secondary-50">
            {/* Header */}
            <div className="bg-gradient-ocean text-white py-12">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/scholarships" className="inline-flex items-center gap-2 text-blue-200 hover:text-white mb-4 transition-smooth">
                        ← Back to Scholarships
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                        {scholarship.name}
                    </h1>
                    <p className="text-xl text-blue-100">
                        {scholarship.university}
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Overview */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-2xl font-bold text-secondary-900">Overview</h2>
                            </CardHeader>
                            <CardBody className="space-y-4">
                                <p className="text-secondary-700 leading-relaxed">
                                    {scholarship.description}
                                </p>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3">
                                        <MapPin className="w-5 h-5 text-primary-600" />
                                        <div>
                                            <div className="text-sm text-secondary-600">Country</div>
                                            <div className="font-semibold text-secondary-900">{scholarship.country}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Globe className="w-5 h-5 text-primary-600" />
                                        <div>
                                            <div className="text-sm text-secondary-600">Region</div>
                                            <div className="font-semibold text-secondary-900">{scholarship.region}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <GraduationCap className="w-5 h-5 text-primary-600" />
                                        <div>
                                            <div className="text-sm text-secondary-600">Degree Level</div>
                                            <div className="font-semibold text-secondary-900">
                                                {scholarship.eligibilityRequirements.degreeLevel}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-5 h-5 text-primary-600" />
                                        <div>
                                            <div className="text-sm text-secondary-600">Deadline</div>
                                            <div className="font-semibold text-secondary-900">{formatDate(scholarship.deadline)}</div>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Coverage */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-2xl font-bold text-secondary-900 flex items-center gap-2">
                                    <Award className="w-6 h-6 text-primary-600" />
                                    Scholarship Coverage
                                </h2>
                            </CardHeader>
                            <CardBody>
                                <div className="bg-primary-50 rounded-lg p-6 mb-4">
                                    <p className="text-lg font-semibold text-primary-900 mb-4">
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
                                                <CheckCircle className={`w-5 h-5 ${item.included ? 'text-success' : 'text-secondary-300'}`} />
                                                <span className={item.included ? 'text-secondary-900' : 'text-secondary-500'}>
                                                    {item.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Eligibility */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-2xl font-bold text-secondary-900">Eligibility Requirements</h2>
                            </CardHeader>
                            <CardBody className="space-y-4">
                                {scholarship.eligibilityRequirements.minGPA && (
                                    <div>
                                        <h3 className="font-semibold text-secondary-900 mb-2">Minimum GPA</h3>
                                        <p className="text-secondary-700">
                                            {scholarship.eligibilityRequirements.minGPA} on a {scholarship.eligibilityRequirements.gpaScale || 4.0} scale
                                        </p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.countries && scholarship.eligibilityRequirements.countries.length > 0 && (
                                    <div>
                                        <h3 className="font-semibold text-secondary-900 mb-2">Eligible Countries</h3>
                                        <p className="text-secondary-700">{scholarship.eligibilityRequirements.countries.join(', ')}</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.excludedCountries && scholarship.eligibilityRequirements.excludedCountries.length > 0 && (
                                    <div>
                                        <h3 className="font-semibold text-secondary-900 mb-2">Excluded Countries</h3>
                                        <p className="text-secondary-700">{scholarship.eligibilityRequirements.excludedCountries.join(', ')}</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.languageRequirements && scholarship.eligibilityRequirements.languageRequirements.length > 0 && (
                                    <div>
                                        <h3 className="font-semibold text-secondary-900 mb-2">Language Requirements</h3>
                                        {scholarship.eligibilityRequirements.languageRequirements.map((langReq, idx) => (
                                            <div key={idx} className="mb-3">
                                                <p className="text-secondary-700 font-medium mb-1">{langReq.language}:</p>
                                                <ul className="list-disc list-inside text-secondary-600 space-y-1">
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
                                    <div>
                                        <h3 className="font-semibold text-secondary-900 mb-2">Work Experience</h3>
                                        <p className="text-secondary-700">{scholarship.eligibilityRequirements.workExperience}</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.ageLimit && (
                                    <div>
                                        <h3 className="font-semibold text-secondary-900 mb-2">Age Limit</h3>
                                        <p className="text-secondary-700">Maximum {scholarship.eligibilityRequirements.ageLimit} years old</p>
                                    </div>
                                )}

                                {scholarship.eligibilityRequirements.otherCriteria && scholarship.eligibilityRequirements.otherCriteria.length > 0 && (
                                    <div>
                                        <h3 className="font-semibold text-secondary-900 mb-2">Other Criteria</h3>
                                        <ul className="list-disc list-inside text-secondary-700 space-y-1">
                                            {scholarship.eligibilityRequirements.otherCriteria.map((criteria, idx) => (
                                                <li key={idx}>{criteria}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </CardBody>
                        </Card>

                        {/* Required Documents */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-2xl font-bold text-secondary-900 flex items-center gap-2">
                                    <FileText className="w-6 h-6 text-primary-600" />
                                    Required Documents
                                </h2>
                            </CardHeader>
                            <CardBody>
                                <ul className="space-y-3">
                                    {scholarship.requiredDocuments.map((doc, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-secondary-700">{doc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardBody>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        <Card variant="premium">
                            <CardBody className="space-y-4">
                                <div className="text-center">
                                    <Clock className="w-12 h-12 text-white mx-auto mb-3" />
                                    <div className="text-sm text-blue-100 mb-1">Application Deadline</div>
                                    <div className="text-2xl font-bold text-white mb-4">{deadlineText}</div>
                                </div>
                                <a href={scholarship.applicationUrl} target="_blank" rel="noopener noreferrer" className="block">
                                    <Button variant="primary" size="lg" className="w-full bg-white text-primary-600 hover:bg-blue-50 gap-2">
                                        Apply Now <ExternalLink className="w-4 h-4" />
                                    </Button>
                                </a>
                                <Link href="/chat" className="block">
                                    <Button variant="outline" size="lg" className="w-full border-white text-white hover:bg-white/10">
                                        Ask AI Concierge
                                    </Button>
                                </Link>
                            </CardBody>
                        </Card>

                        {/* Tags */}
                        <Card>
                            <CardHeader>
                                <h3 className="font-bold text-secondary-900">Tags</h3>
                            </CardHeader>
                            <CardBody>
                                <div className="flex flex-wrap gap-2">
                                    {scholarship.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1.5 bg-primary-100 text-primary-700 text-sm rounded-lg font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>

                        {/* Fields */}
                        <Card>
                            <CardHeader>
                                <h3 className="font-bold text-secondary-900">Fields of Study</h3>
                            </CardHeader>
                            <CardBody>
                                <div className="space-y-2">
                                    {scholarship.field.map((field) => (
                                        <div key={field} className="flex items-center gap-2">
                                            <GraduationCap className="w-4 h-4 text-primary-600" />
                                            <span className="text-secondary-700">{field}</span>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
