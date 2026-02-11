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
    },
    {
        id: 'vanier-canada',
        name: 'Vanier Canada Graduate Scholarships',
        university: 'Various Canadian Universities',
        country: 'Canada',
        region: 'North America',
        field: ['Health Sciences', 'Natural Sciences', 'Engineering', 'Social Sciences'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: false,
            travel: false,
            insurance: true,
            description: 'CAD $50,000/year for 3 years + tuition coverage'
        },
        description: 'The Vanier CGS program aims to attract and retain world-class doctoral students and establish Canada as a global center of excellence in research and higher learning.',
        eligibilityRequirements: {
            degreeLevel: 'PhD',
            minGPA: 3.5,
            gpaScale: 4.0,
            languageRequirements: [{
                language: 'English/French',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: false },
                    { name: 'TOEFL', minScore: '90', required: false }
                ]
            }],
            otherCriteria: ['Academic excellence', 'Research potential', 'Leadership']
        },
        requiredDocuments: [
            'Nomination by Canadian university',
            'Research proposal',
            'Three reference letters',
            'Academic transcripts',
            'Leadership statement'
        ],
        deadline: '2026-11-01',
        applicationUrl: 'https://vanier.gc.ca/',
        tags: ['Canada', 'PhD', 'Research Excellence'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'mext-japan',
        name: 'MEXT Scholarship (Japanese Government)',
        university: 'Various Japanese Universities',
        country: 'Japan',
        region: 'Asia',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: false,
            travel: true,
            insurance: false,
            description: 'Full tuition + ¥144,000/month + airfare + Japanese language training'
        },
        description: 'The Japanese Government (MEXT) Scholarship offers international students the opportunity to study in Japan with full financial support.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            ageLimit: 35,
            languageRequirements: [{
                language: 'English/Japanese',
                tests: [
                    { name: 'JLPT', required: false }
                ]
            }]
        },
        requiredDocuments: [
            'Application form',
            'Research plan',
            'Two recommendation letters',
            'Academic transcripts',
            'Health certificate',
            'Passport copy'
        ],
        deadline: '2026-05-31',
        applicationUrl: 'https://www.studyinjapan.go.jp/en/planning/scholarship/',
        tags: ['Japan', 'Language Training', 'Full Coverage'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'orange-tulip-netherlands',
        name: 'Orange Tulip Scholarship',
        university: 'Various Dutch Universities',
        country: 'Netherlands',
        region: 'Europe',
        field: ['Business', 'Engineering', 'Social Sciences', 'Arts'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: false,
            travel: false,
            insurance: false,
            description: 'Full tuition + €10,000-€24,000 living allowance'
        },
        description: 'The Orange Tulip Scholarship Programme offers talented students from select countries the opportunity to study in the Netherlands.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['Brazil', 'China', 'India', 'Indonesia', 'Mexico', 'Russia', 'South Korea', 'Thailand', 'Vietnam'],
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: true },
                    { name: 'TOEFL', minScore: '90', required: true }
                ]
            }]
        },
        requiredDocuments: [
            'Online application',
            'Motivation letter',
            'CV',
            'Academic transcripts',
            'Two recommendation letters',
            'English proficiency proof'
        ],
        deadline: '2027-04-01',
        applicationUrl: 'https://www.orangetulipscholarship.nl/',
        tags: ['Netherlands', 'Select Countries', 'Business'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'swiss-government-excellence',
        name: 'Swiss Government Excellence Scholarships',
        university: 'Various Swiss Universities',
        country: 'Switzerland',
        region: 'Europe',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: false,
            insurance: true,
            description: 'Full tuition + CHF 1,920/month + housing allowance + health insurance'
        },
        description: 'The Swiss Government Excellence Scholarships promote international exchange and research cooperation between Switzerland and over 180 countries.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            languageRequirements: [{
                language: 'English/German/French',
                tests: [
                    { name: 'Language certificate', required: true }
                ]
            }],
            otherCriteria: ['Academic excellence', 'Research proposal required']
        },
        requiredDocuments: [
            'Application form',
            'Research proposal',
            'Two recommendation letters',
            'Academic transcripts',
            'Language certificate',
            'Motivation letter'
        ],
        deadline: '2026-12-01',
        applicationUrl: 'https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html',
        tags: ['Switzerland', 'Research', 'High Stipend'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'kgsp-korea',
        name: 'Korean Government Scholarship Program (KGSP)',
        university: 'Various Korean Universities',
        country: 'South Korea',
        region: 'Asia',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: 'Full tuition + KRW 900,000/month + settlement allowance + airfare + Korean language training'
        },
        description: 'KGSP offers international students the opportunity to conduct advanced studies at higher educational institutions in Korea for graduate degrees.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            ageLimit: 40,
            minGPA: 2.64,
            gpaScale: 4.0,
            languageRequirements: [{
                language: 'English/Korean',
                tests: [
                    { name: 'TOPIK', required: false },
                    { name: 'IELTS', minScore: '5.5', required: false }
                ]
            }]
        },
        requiredDocuments: [
            'Application form',
            'Personal statement',
            'Study plan',
            'Two recommendation letters',
            'Academic transcripts',
            'Language proficiency certificate',
            'Health certificate'
        ],
        deadline: '2026-03-31',
        applicationUrl: 'https://www.studyinkorea.go.kr/en/sub/gks/allnew_invite.do',
        tags: ['Korea', 'Language Training', 'Full Coverage'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'commonwealth-scholarship',
        name: 'Commonwealth Scholarships',
        university: 'Various UK Universities',
        country: 'United Kingdom',
        region: 'Europe',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: false,
            travel: true,
            insurance: false,
            description: 'Full tuition + living allowance + airfare + thesis grant'
        },
        description: 'Commonwealth Scholarships are for students from low and middle income Commonwealth countries, for full-time Master\'s study in the UK.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['Commonwealth countries - see list'],
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: true }
                ]
            }],
            otherCriteria: ['Unable to afford UK studies without scholarship', 'Commitment to development']
        },
        requiredDocuments: [
            'Online application',
            'Supporting statement',
            'Development impact statement',
            'Two references',
            'Academic transcripts',
            'English language certificate'
        ],
        deadline: '2026-12-14',
        applicationUrl: 'https://cscuk.fcdo.gov.uk/scholarships/',
        tags: ['UK', 'Commonwealth', 'Development Focus'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'nz-development-scholarship',
        name: 'New Zealand Development Scholarships',
        university: 'Various New Zealand Universities',
        country: 'New Zealand',
        region: 'Oceania',
        field: ['Development Studies', 'Agriculture', 'Health', 'Education'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: 'Full tuition + NZD 491/week + establishment allowance + travel + insurance'
        },
        description: 'New Zealand Development Scholarships enable people from developing countries to study in New Zealand, helping them gain knowledge and skills to support their country\'s development.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['Developing countries in Asia, Africa, Latin America, Pacific'],
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: true }
                ]
            }],
            otherCriteria: ['Must return to home country for 2 years']
        },
        requiredDocuments: [
            'Online application',
            'Academic transcripts',
            'Two references',
            'Personal statement',
            'English test results',
            'Employer endorsement'
        ],
        deadline: '2026-07-31',
        applicationUrl: 'https://www.mfat.govt.nz/en/aid-and-development/scholarships/',
        tags: ['New Zealand', 'Development', 'Pacific Focus'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'vlir-uos-belgium',
        name: 'VLIR-UOS Scholarships',
        university: 'Various Belgian Universities',
        country: 'Belgium',
        region: 'Europe',
        field: ['Development Studies', 'Agriculture', 'Health', 'Environment'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: true,
            description: 'Full tuition + €1,200/month + housing + travel + insurance'
        },
        description: 'VLIR-UOS awards scholarships to students from 54 eligible countries in Africa, Asia and Latin America to follow an English-taught master programme at a Flemish university or university college in Belgium.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['54 eligible countries - see VLIR-UOS list'],
            workExperience: 'Preferred',
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: true },
                    { name: 'TOEFL', minScore: '90', required: true }
                ]
            }]
        },
        requiredDocuments: [
            'Online application',
            'Motivation letter',
            'CV',
            'Two recommendation letters',
            'Academic transcripts',
            'English proficiency proof',
            'Employer recommendation (if applicable)'
        ],
        deadline: '2027-02-28',
        applicationUrl: 'https://www.vliruos.be/en/scholarships',
        tags: ['Belgium', 'Development', 'Work Experience Valued'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'rotary-peace-fellowship',
        name: 'Rotary Peace Fellowship',
        university: 'Rotary Peace Centers Worldwide',
        country: 'Multiple Countries',
        region: 'Global',
        field: ['Peace and Conflict Studies', 'International Relations', 'Development'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: true,
            insurance: false,
            description: 'Full tuition + living expenses + travel + internship funding'
        },
        description: 'Rotary Peace Fellowships cover tuition, fees, room and board, and all related expenses for master\'s degree students and professional certificate participants committed to peace and conflict resolution.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            workExperience: '3+ years in peace/development work',
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'TOEFL', minScore: '100', required: true },
                    { name: 'IELTS', minScore: '7.0', required: true }
                ]
            }],
            otherCriteria: ['Commitment to peace', 'Leadership potential', 'Not a Rotary member or employee']
        },
        requiredDocuments: [
            'Online application',
            'Essays on peace work',
            'Three endorsements',
            'Academic transcripts',
            'CV',
            'English proficiency scores'
        ],
        deadline: '2026-05-15',
        applicationUrl: 'https://www.rotary.org/en/our-programs/peace-fellowships',
        tags: ['Peace Studies', 'Global', 'Work Experience Required'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'aga-khan-foundation',
        name: 'Aga Khan Foundation International Scholarship',
        university: 'Universities Worldwide',
        country: 'Multiple Countries',
        region: 'Global',
        field: ['All Fields'],
        coverage: {
            tuition: true,
            stipend: true,
            housing: true,
            travel: false,
            insurance: false,
            description: '50% grant + 50% loan (interest-free) covering full costs'
        },
        description: 'The Aga Khan Foundation provides a limited number of scholarships each year for postgraduate studies to outstanding students from select developing countries who have no other means of financing their studies.',
        eligibilityRequirements: {
            degreeLevel: 'Master',
            countries: ['Bangladesh', 'India', 'Pakistan', 'Afghanistan', 'Tajikistan', 'Syria', 'Egypt', 'Kenya', 'Tanzania', 'Uganda', 'Madagascar', 'Mozambique'],
            minGPA: 3.0,
            gpaScale: 4.0,
            languageRequirements: [{
                language: 'English',
                tests: [
                    { name: 'IELTS', minScore: '6.5', required: false }
                ]
            }],
            otherCriteria: ['Financial need', 'Admission to reputable university', 'No other funding source']
        },
        requiredDocuments: [
            'Online application',
            'Academic records',
            'Admission letters',
            'Two recommendation letters',
            'Financial information',
            'Study plan',
            'Employment history'
        ],
        deadline: '2026-03-31',
        applicationUrl: 'https://www.akdn.org/our-agencies/aga-khan-foundation/international-scholarship-programme',
        tags: ['Global', 'Financial Need', 'Select Countries'],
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
