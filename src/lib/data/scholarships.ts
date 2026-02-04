import { Scholarship } from '@/types/scholarship';

/**
 * Curated seed data of 100% full-tuition scholarships
 * This is a manually verified collection of prestigious scholarship programs
 */
export const scholarships: Scholarship[] = [
    {
        id: 'fulbright-usa',
        name: 'Fulbright Foreign Student Program',
        university: 'Various U.S. Universities',
        country: 'United States',
        region: 'North America',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: 'Full tuition + monthly stipend + airfare + health insurance'
        },
        description: 'The Fulbright Program provides grants for international students to study in the United States. It covers tuition, living expenses, airfare, and health insurance.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'TOEFL', minScore: '80', required: true },
                    { name: 'IELTS', minScore: '6.5', required: true }
                ]
            }],
            otherCriteria: ['Must return to home country for 2 years after completion']
        },
        requiredDocuments: [
            'Statement of Purpose',
            'Three Letters of Recommendation',
            'Academic Transcripts',
            'CV/Resume',
            'English Proficiency Test Scores',
            'Research Proposal (for research programs)'
        ],
        deadline: '2026-10-15',
        applicationUrl: 'https://foreign.fulbrightonline.org/',
        tags: ['Prestigious', 'All Fields', 'Full Coverage'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'erasmus-mundus',
        name: 'Erasmus Mundus Joint Master Degrees',
        university: 'Consortium of European Universities',
        country: 'Multiple European Countries',
        region: 'Europe',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: false,
            travel: true,
            insurance: true,
            description: 'Full tuition + €1,400/month stipend + travel costs + insurance'
        },
        description: 'Erasmus Mundus offers prestigious scholarships for international students to pursue joint master\'s degrees across multiple European universities.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'TOEFL', minScore: '90', required: false },
                    { name: 'IELTS', minScore: '6.5', required: false }
                ]
            }]
        },
        requiredDocuments: [
            'Motivation Letter',
            'Two Letters of Recommendation',
            'Academic Transcripts',
            'CV',
            'Language Proficiency Proof',
            'Copy of Passport'
        ],
        deadline: '2027-01-15',
        applicationUrl: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en',
        tags: ['Europe', 'Joint Degree', 'High Stipend'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'daad-germany',
        name: 'DAAD Scholarships for Development-Related Postgraduate Courses',
        university: 'Various German Universities',
        country: 'Germany',
        region: 'Europe',
        field: ['Engineering', 'Natural Sciences', 'Social Sciences', 'Development Studies'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: 'Full tuition + €934/month stipend + rent allowance + travel + insurance'
        },
        description: 'DAAD offers scholarships for postgraduate courses with relevance to developing countries, covering all expenses for studying in Germany.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['Developing countries - see DAAD list'],
            workExperience: '2+ years preferred',
            languageRequirements: [{
                language: 'English/German',
                tests: [
                    { name: 'TOEFL', minScore: '88', required: false },
                    { name: 'IELTS', minScore: '6.5', required: false }
                ]
            }]
        },
        requiredDocuments: [
            'DAAD Application Form',
            'Letter of Motivation',
            'Two Letters of Recommendation',
            'CV',
            'Academic Transcripts',
            'Proof of Work Experience',
            'Language Certificate'
        ],
        deadline: '2026-08-31',
        applicationUrl: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/',
        tags: ['Germany', 'Development', 'Work Experience Valued'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'chevening-uk',
        name: 'Chevening Scholarships',
        university: 'Various UK Universities',
        country: 'United Kingdom',
        region: 'Europe',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: false,
            description: 'Full tuition + monthly living allowance + travel costs'
        },
        description: 'Chevening Scholarships are the UK government\'s global scholarship programme, funded by the Foreign, Commonwealth and Development Office.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            workExperience: '2+ years required',
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: true }
                ]
            }],
            otherCriteria: ['Must return to home country for 2 years after completion', 'Leadership potential required']
        },
        requiredDocuments: [
            'Chevening Application Form',
            'Two References',
            'University Offer Letters (3 choices)',
            'Academic Transcripts',
            'English Language Certificate',
            'Passport Copy'
        ],
        deadline: '2026-11-02',
        applicationUrl: 'https://www.chevening.org/scholarships/',
        tags: ['UK', 'Leadership', 'Prestigious'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'swedish-institute',
        name: 'Swedish Institute Scholarships for Global Professionals',
        university: 'Various Swedish Universities',
        country: 'Sweden',
        region: 'Europe',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: false,
            travel: true,
            insurance: true,
            description: 'Full tuition + SEK 12,000/month + travel grant + insurance'
        },
        description: 'SISGP offers scholarships for highly qualified students from select countries to pursue master\'s studies in Sweden.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['See SI eligible countries list'],
            workExperience: '3,000+ hours work experience',
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'TOEFL', minScore: '90', required: false },
                    { name: 'IELTS', minScore: '6.5', required: false }
                ]
            }]
        },
        requiredDocuments: [
            'SI Scholarship Application',
            'CV',
            'Motivation Letter',
            'Two Reference Letters',
            'University Admission',
            'Proof of Work Experience'
        ],
        deadline: '2027-02-20',
        applicationUrl: 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/',
        tags: ['Sweden', 'Nordic', 'Work Experience Required'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'australia-awards',
        name: 'Australia Awards Scholarships',
        university: 'Various Australian Universities',
        country: 'Australia',
        region: 'Oceania',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: 'Full tuition + living allowance + establishment allowance + travel'
        },
        description: 'Australia Awards Scholarships offer opportunities for people from developing countries to undertake full-time undergraduate or postgraduate study at participating Australian universities.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['Indo-Pacific region countries'],
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: true }
                ]
            }]
        },
        requiredDocuments: [
            'Online Application Form',
            'Academic Transcripts',
            'Two References',
            'Statement of Purpose',
            'English Test Results',
            'Passport Copy'
        ],
        deadline: '2026-04-30',
        applicationUrl: 'https://www.dfat.gov.au/people-to-people/australia-awards',
        tags: ['Australia', 'Development', 'Indo-Pacific'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'gates-cambridge',
        name: 'Gates Cambridge Scholarships',
        university: 'University of Cambridge',
        country: 'United Kingdom',
        region: 'Europe',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: false,
            description: 'Full tuition + £20,000+ stipend + airfare + family allowance'
        },
        description: 'Gates Cambridge Scholarships are one of the most prestigious international scholarships, awarded to outstanding applicants from outside the UK.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            minGPA: 3.7,
            gpaScale: 4.0,
            excludedCountries: ['United Kingdom'],
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '7.5', required: true },
                    { name: 'TOEFL', minScore: '110', required: true }
                ]
            }],
            otherCriteria: ['Exceptional academic excellence', 'Leadership potential', 'Commitment to improving lives of others']
        },
        requiredDocuments: [
            'Gates Cambridge Section of Application',
            'Research Proposal',
            'Two Academic References',
            'Academic Transcripts',
            'Personal Statement',
            'CV'
        ],
        deadline: '2026-12-05',
        applicationUrl: 'https://www.gatescambridge.org/',
        tags: ['Highly Competitive', 'Cambridge', 'Leadership'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'rhodes-oxford',
        name: 'Rhodes Scholarships',
        university: 'University of Oxford',
        country: 'United Kingdom',
        region: 'Europe',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: false,
            description: 'Full tuition + living stipend + travel + settling-in allowance'
        },
        description: 'The Rhodes Scholarship is the oldest and most celebrated international scholarship programme, enabling outstanding young people to study at Oxford.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            ageLimit: 28,
            minGPA: 3.7,
            gpaScale: 4.0,
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '7.5', required: true }
                ]
            }],
            otherCriteria: ['Exceptional intellect', 'Character', 'Leadership', 'Commitment to service']
        },
        requiredDocuments: [
            'Online Application',
            'Personal Statement',
            'Five to Eight References',
            'Academic Transcripts',
            'Photograph',
            'Proof of Citizenship'
        ],
        deadline: '2026-10-01',
        applicationUrl: 'https://www.rhodeshouse.ox.ac.uk/scholarships/the-rhodes-scholarship/',
        tags: ['Highly Competitive', 'Oxford', 'Historic'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'eiffel-france',
        name: 'Eiffel Excellence Scholarship Programme',
        university: 'Various French Universities',
        country: 'France',
        region: 'Europe',
        field: ['Engineering', 'Economics', 'Law', 'Political Science'],
        coverage: {
            tuition: false,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: '€1,400/month stipend + travel + insurance (tuition waived by university)'
        },
        description: 'The Eiffel Excellence Scholarship Programme enables French higher education institutions to attract top foreign students to master\'s and PhD programs.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            ageLimit: 30,
            excludedCountries: ['France'],
            languageRequirements: [{
                language: 'English/French',
                tests: [
                    { name: 'DELF/DALF', required: false }
                ]
            }]
        },
        requiredDocuments: [
            'Application submitted by French institution',
            'Academic Transcripts',
            'Motivation Letter',
            'Study Plan',
            'Two Recommendation Letters'
        ],
        deadline: '2027-01-10',
        applicationUrl: 'https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence',
        tags: ['France', 'STEM', 'Institution Nominated'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'schwarzman-china',
        name: 'Schwarzman Scholars',
        university: 'Tsinghua University',
        country: 'China',
        region: 'Asia',
        field: ['Public Policy', 'Economics', 'Business', 'International Studies'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: 'Full tuition + room & board + travel + personal stipend'
        },
        description: 'Schwarzman Scholars is designed to prepare future leaders to meet the geopolitical challenges of the 21st century through a one-year Master\'s program at Tsinghua University.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            ageLimit: 28,
            minGPA: 3.5,
            gpaScale: 4.0,
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'TOEFL', minScore: '100', required: true },
                    { name: 'IELTS', minScore: '7.0', required: true }
                ]
            }],
            otherCriteria: ['Leadership potential', 'Intellectual ability', 'Strength of character']
        },
        requiredDocuments: [
            'Online Application',
            'Personal Essays',
            'Video Submission',
            'Three Recommendation Letters',
            'Academic Transcripts',
            'Current Resume',
            'English Proficiency Scores'
        ],
        deadline: '2026-09-21',
        applicationUrl: 'https://www.schwarzmanscholars.org/',
        tags: ['China', 'Leadership', 'One-Year Program'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

/**
 * Get all scholarships
 */
export function getAllScholarships(): Scholarship[] {
    return scholarships;
}

/**
 * Get scholarship by ID
 */
export function getScholarshipById(id: string): Scholarship | undefined {
    return scholarships.find(s => s.id === id);
}

/**
 * Get unique countries
 */
export function getUniqueCountries(): string[] {
    return Array.from(new Set(scholarships.map(s => s.country))).sort();
}

/**
 * Get unique regions
 */
export function getUniqueRegions(): string[] {
    return Array.from(new Set(scholarships.map(s => s.region))).sort();
}

/**
 * Get unique fields
 */
export function getUniqueFields(): string[] {
    const fields = new Set<string>();
    scholarships.forEach(s => s.field.forEach(f => fields.add(f)));
    return Array.from(fields).sort();
}
