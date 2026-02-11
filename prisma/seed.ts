import { PrismaClient, DegreeLevel, FundingType } from '@prisma/client';

const prisma = new PrismaClient();

const scholarships = [
    // ========== USA SCHOLARSHIPS ==========
    {
        name: 'Fulbright Foreign Student Program',
        provider: 'U.S. Department of State',
        country: 'USA',
        field: 'All Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 50000,
        currency: 'USD',
        deadline: new Date('2026-10-15'),
        description: 'The Fulbright Program provides grants for international students to pursue Master\'s or Ph.D. degrees in the United States. Covers tuition, airfare, living stipend, and health insurance.',
        eligibility: {
            requirements: ['Bachelor\'s degree', 'English proficiency', 'Leadership potential', 'Return to home country after completion'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['Transcripts', 'Letters of recommendation', 'Personal statement', 'TOEFL/IELTS scores'],
            tests: ['TOEFL (minimum 80 iBT) or IELTS (minimum 6.5)']
        },
        benefits: {
            coverage: ['Full tuition', 'Monthly stipend ($1,500-$2,500)', 'Health insurance', 'Round-trip airfare', 'Book allowance'],
            duration: '2 years'
        },
        applicationUrl: 'https://foreign.fulbrightonline.org/'
    },
    {
        name: 'Humphrey Fellowship Program',
        provider: 'U.S. Department of State',
        country: 'USA',
        field: 'Public Policy, Education, Law, Public Health',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 45000,
        currency: 'USD',
        deadline: new Date('2026-09-01'),
        description: 'A non-degree program for experienced professionals from designated countries. Provides one year of professional development in the United States.',
        eligibility: {
            requirements: ['5+ years professional experience', 'Bachelor\'s degree', 'Leadership record', 'English proficiency'],
            gpaMin: null,
            ageLimit: null
        },
        requirements: {
            documents: ['CV', 'Work experience certificates', 'Essays', 'References'],
            tests: ['TOEFL (minimum 80 iBT)']
        },
        benefits: {
            coverage: ['Full tuition', 'Monthly stipend', 'Health insurance', 'Travel costs', 'Professional development'],
            duration: '1 year'
        },
        applicationUrl: 'https://www.humphreyfellowship.org/'
    },

    // ========== UK SCHOLARSHIPS ==========
    {
        name: 'Chevening Scholarships',
        provider: 'UK Government',
        country: 'United Kingdom',
        field: 'All Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 35000,
        currency: 'GBP',
        deadline: new Date('2026-11-02'),
        description: 'UK government\'s global scholarship program for future leaders. Fully funded one-year Master\'s degree at any UK university.',
        eligibility: {
            requirements: ['2+ years work experience', 'Bachelor\'s degree', 'Leadership potential', 'Return to home country'],
            gpaMin: null,
            ageLimit: null
        },
        requirements: {
            documents: ['University transcripts', 'Two references', 'Essays (4)', 'Passport'],
            tests: ['IELTS (minimum 6.5 overall)']
        },
        benefits: {
            coverage: ['Full tuition fees', 'Monthly stipend (£1,347)', 'Travel costs', 'Arrival allowance', 'Thesis grant'],
            duration: '1 year'
        },
        applicationUrl: 'https://www.chevening.org/apply/'
    },
    {
        name: 'Commonwealth Scholarships',
        provider: 'Commonwealth Scholarship Commission',
        country: 'United Kingdom',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 30000,
        currency: 'GBP',
        deadline: new Date('2026-12-15'),
        description: 'For students from low and middle-income Commonwealth countries to pursue Master\'s and PhD degrees in the UK.',
        eligibility: {
            requirements: ['From Commonwealth country', 'Cannot afford UK study', 'Bachelor\'s degree (2:1 or above)'],
            gpaMin: 3.3,
            ageLimit: null
        },
        requirements: {
            documents: ['Academic transcripts', 'References', 'Development impact statement', 'Research proposal (PhD)'],
            tests: ['IELTS (minimum 6.5-7.0)']
        },
        benefits: {
            coverage: ['Full tuition', 'Monthly stipend (£1,347)', 'Airfare', 'Thesis grant', 'Study travel grant'],
            duration: '1-3 years'
        },
        applicationUrl: 'https://cscuk.fcdo.gov.uk/scholarships/'
    },
    {
        name: 'Gates Cambridge Scholarships',
        provider: 'Bill and Melinda Gates Foundation',
        country: 'United Kingdom',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 40000,
        currency: 'GBP',
        deadline: new Date('2026-12-05'),
        description: 'Prestigious scholarship for outstanding students from outside the UK to pursue postgraduate study at Cambridge University.',
        eligibility: {
            requirements: ['Outstanding academic achievement', 'Leadership potential', 'Commitment to improving others\' lives'],
            gpaMin: 3.7,
            ageLimit: null
        },
        requirements: {
            documents: ['Academic transcripts', 'Research proposal', 'References', 'Personal statement'],
            tests: ['IELTS/TOEFL as per Cambridge requirements']
        },
        benefits: {
            coverage: ['Full tuition', 'Maintenance allowance (£20,000/year)', 'Airfare', 'Family allowance', 'Academic development'],
            duration: '1-4 years'
        },
        applicationUrl: 'https://www.gatescambridge.org/'
    },

    // ========== GERMANY SCHOLARSHIPS ==========
    {
        name: 'DAAD Scholarships for Development-Related Postgraduate Courses',
        provider: 'DAAD (German Academic Exchange Service)',
        country: 'Germany',
        field: 'Development Studies, Engineering, Agriculture, Public Health',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 20000,
        currency: 'EUR',
        deadline: new Date('2026-08-31'),
        description: 'Scholarships for professionals from developing countries to pursue development-related Master\'s programs in Germany.',
        eligibility: {
            requirements: ['From developing country', '2+ years work experience', 'Bachelor\'s degree', 'Relevant work experience'],
            gpaMin: 3.0,
            ageLimit: 36
        },
        requirements: {
            documents: ['CV', 'Motivation letter', 'Recommendation letters', 'Work certificates', 'Language certificate'],
            tests: ['German or English proficiency depending on program']
        },
        benefits: {
            coverage: ['Monthly stipend (€934)', 'Health insurance', 'Travel allowance', 'Study allowance'],
            duration: '12-42 months'
        },
        applicationUrl: 'https://www.daad.de/en/study-and-research-in-germany/scholarships/'
    },
    {
        name: 'Heinrich Böll Foundation Scholarships',
        provider: 'Heinrich Böll Foundation',
        country: 'Germany',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 18000,
        currency: 'EUR',
        deadline: new Date('2027-03-01'),
        description: 'Scholarships for international students with excellent academic records and social/political engagement.',
        eligibility: {
            requirements: ['Excellent academic record', 'Social/political engagement', 'Green values alignment'],
            gpaMin: 3.5,
            ageLimit: null
        },
        requirements: {
            documents: ['CV', 'Motivation letter', 'Academic transcripts', 'Letters of recommendation', 'Proof of engagement'],
            tests: ['German or English proficiency']
        },
        benefits: {
            coverage: ['Monthly stipend (€934)', 'Family allowance if applicable', 'Health insurance', 'Travel costs'],
            duration: '2-4 years'
        },
        applicationUrl: 'https://www.boell.de/en/foundation/application'
    },
    {
        name: 'Konrad Adenauer Foundation Scholarships',
        provider: 'Konrad Adenauer Foundation',
        country: 'Germany',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 18000,
        currency: 'EUR',
        deadline: new Date('2026-07-15'),
        description: 'Scholarships for international students with outstanding academic achievements and social commitment.',
        eligibility: {
            requirements: ['Excellent academic performance', 'Social/political engagement', 'Leadership potential'],
            gpaMin: 3.5,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'CV', 'Motivation letter', 'Academic records', 'References'],
            tests: ['Language proficiency (German or English)']
        },
        benefits: {
            coverage: ['Monthly stipend (€934)', 'Health insurance', 'Family allowance', 'Ideational support program'],
            duration: '2-4 years'
        },
        applicationUrl: 'https://www.kas.de/en/web/begabtenfoerderung-und-kultur/scholarship-application'
    },

    // ========== FRANCE SCHOLARSHIPS ==========
    {
        name: 'Eiffel Excellence Scholarship Program',
        provider: 'French Ministry of Europe and Foreign Affairs',
        country: 'France',
        field: 'Engineering, Economics, Law, Political Science',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 25000,
        currency: 'EUR',
        deadline: new Date('2027-01-10'),
        description: 'Prestigious scholarship for outstanding international students to pursue Master\'s degrees in France.',
        eligibility: {
            requirements: ['Age under 30', 'Excellent academic record', 'Nominated by French institution'],
            gpaMin: 3.7,
            ageLimit: 30
        },
        requirements: {
            documents: ['Nomination by French university', 'Academic transcripts', 'CV', 'Motivation letter'],
            tests: ['French or English proficiency']
        },
        benefits: {
            coverage: ['Monthly allowance (€1,400)', 'Health insurance', 'Cultural activities', 'Return ticket'],
            duration: '12-24 months'
        },
        applicationUrl: 'https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence'
    },
    {
        name: 'Emile Boutmy Scholarships (Sciences Po)',
        provider: 'Sciences Po',
        country: 'France',
        field: 'Social Sciences, Political Science, International Relations',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.PARTIAL,
        amount: 15000,
        currency: 'EUR',
        deadline: new Date('2027-01-05'),
        description: 'Merit-based scholarships for outstanding international students admitted to Sciences Po Master\'s programs.',
        eligibility: {
            requirements: ['Non-EU student', 'Admitted to Sciences Po', 'Excellent academic record', 'Financial need'],
            gpaMin: 3.5,
            ageLimit: null
        },
        requirements: {
            documents: ['Sciences Po application', 'Financial documents', 'Academic transcripts', 'Motivation letter'],
            tests: ['English proficiency (TOEFL/IELTS)']
        },
        benefits: {
            coverage: ['Tuition waiver (€10,000-€19,000)', 'Living allowance (€5,000-€10,000)'],
            duration: '2 years'
        },
        applicationUrl: 'https://www.sciencespo.fr/students/en/finances/financial-aid'
    },

    // ========== NETHERLANDS SCHOLARSHIPS ==========
    {
        name: 'Holland Scholarship',
        provider: 'Dutch Ministry of Education',
        country: 'Netherlands',
        field: 'All Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.PARTIAL,
        amount: 5000,
        currency: 'EUR',
        deadline: new Date('2027-02-01'),
        description: 'Scholarship for international students from outside the European Economic Area to study in the Netherlands.',
        eligibility: {
            requirements: ['Non-EEA nationality', 'Never studied in Netherlands', 'Admitted to Dutch university'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['University admission letter', 'Academic transcripts', 'Motivation letter'],
            tests: ['IELTS (6.5) or TOEFL (90)']
        },
        benefits: {
            coverage: ['One-time payment of €5,000'],
            duration: 'One-time payment'
        },
        applicationUrl: 'https://www.studyinholland.nl/finances/holland-scholarship'
    },
    {
        name: 'Orange Tulip Scholarship',
        provider: 'Nuffic',
        country: 'Netherlands',
        field: 'All Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.PARTIAL,
        amount: 12000,
        currency: 'EUR',
        deadline: new Date('2027-04-01'),
        description: 'Scholarships for talented students from specific countries to study in the Netherlands.',
        eligibility: {
            requirements: ['From eligible country', 'Excellent academic record', 'Admitted to participating Dutch university'],
            gpaMin: 3.3,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'Motivation letter', 'CV'],
            tests: ['English proficiency']
        },
        benefits: {
            coverage: ['Partial tuition waiver or living allowance (varies by university)'],
            duration: '1-2 years'
        },
        applicationUrl: 'https://www.orangetulipscholarship.com/'
    },

    // ========== SWEDEN SCHOLARSHIPS ==========
    {
        name: 'Swedish Institute Scholarships for Global Professionals',
        provider: 'Swedish Institute',
        country: 'Sweden',
        field: 'All Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 30000,
        currency: 'EUR',
        deadline: new Date('2027-02-20'),
        description: 'Full scholarships for highly qualified students from eligible countries to pursue Master\'s degrees in Sweden.',
        eligibility: {
            requirements: ['From eligible country', '3,000+ hours work experience', 'Leadership potential', 'Commitment to development'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['CV', 'Motivation letter', 'References', 'Work certificates', 'University admission'],
            tests: ['English proficiency (TOEFL 90/IELTS 6.5)']
        },
        benefits: {
            coverage: ['Full tuition', 'Living expenses (SEK 10,000/month)', 'Travel grant', 'Insurance'],
            duration: '1-2 years'
        },
        applicationUrl: 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/'
    },
    {
        name: 'Uppsala University IPK Scholarships',
        provider: 'Uppsala University',
        country: 'Sweden',
        field: 'All Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 25000,
        currency: 'EUR',
        deadline: new Date('2027-01-20'),
        description: 'Scholarships for outstanding international students to study at Uppsala University.',
        eligibility: {
            requirements: ['Excellent academic record', 'Admitted to Uppsala University Master\'s program'],
            gpaMin: 3.5,
            ageLimit: null
        },
        requirements: {
            documents: ['Uppsala application', 'Academic transcripts', 'Motivation letter'],
            tests: ['English proficiency']
        },
        benefits: {
            coverage: ['Full tuition waiver', 'Living allowance (SEK 9,000/month)'],
            duration: '2 years'
        },
        applicationUrl: 'https://www.uu.se/en/admissions/scholarships/'
    },

    // ========== NORWAY SCHOLARSHIPS ==========
    {
        name: 'Norwegian Government Quota Scheme',
        provider: 'Norwegian Government',
        country: 'Norway',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 30000,
        currency: 'EUR',
        deadline: new Date('2026-12-01'),
        description: 'Scholarships for students from developing countries and countries in transition to study in Norway.',
        eligibility: {
            requirements: ['From eligible country', 'Admitted to Norwegian university', 'Return commitment'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['University admission', 'Academic transcripts', 'Motivation letter', 'References'],
            tests: ['English proficiency (TOEFL 90/IELTS 6.5)']
        },
        benefits: {
            coverage: ['Full tuition (free in Norway)', 'Living expenses grant', 'Travel costs'],
            duration: '2-4 years'
        },
        applicationUrl: 'https://www.udir.no/globalassets/filer/tall-og-forskning/stipend/quota-scheme-information.pdf'
    },

    // ========== SWITZERLAND SCHOLARSHIPS ==========
    {
        name: 'Swiss Government Excellence Scholarships',
        provider: 'Swiss Government',
        country: 'Switzerland',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 35000,
        currency: 'CHF',
        deadline: new Date('2026-12-15'),
        description: 'Research scholarships for foreign scholars and artists to pursue doctoral or postdoctoral research in Switzerland.',
        eligibility: {
            requirements: ['Excellent academic record', 'Research proposal', 'Host institution acceptance'],
            gpaMin: 3.7,
            ageLimit: null
        },
        requirements: {
            documents: ['Research proposal', 'Academic CV', 'Transcripts', 'References', 'Host acceptance letter'],
            tests: ['Language proficiency (English, French, or German)']
        },
        benefits: {
            coverage: ['Monthly allowance (CHF 1,920)', 'Health insurance', 'Housing allowance', 'Travel costs'],
            duration: '1-3 years'
        },
        applicationUrl: 'https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html'
    },

    // ========== AUSTRALIA SCHOLARSHIPS ==========
    {
        name: 'Australia Awards Scholarships',
        provider: 'Australian Government',
        country: 'Australia',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 50000,
        currency: 'AUD',
        deadline: new Date('2027-04-30'),
        description: 'Long-term development awards for students from developing countries to undertake full-time undergraduate or postgraduate study in Australia.',
        eligibility: {
            requirements: ['From eligible country', 'Return to home country', 'Development impact potential'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'References', 'Development statement'],
            tests: ['IELTS (6.5 overall)']
        },
        benefits: {
            coverage: ['Full tuition', 'Return airfare', 'Living allowance (AUD 3,000/month)', 'Health insurance', 'Pre-course English'],
            duration: '2-4 years'
        },
        applicationUrl: 'https://www.dfat.gov.au/people-to-people/australia-awards/Pages/australia-awards-scholarships'
    },
    {
        name: 'Endeavour Postgraduate Scholarship',
        provider: 'Australian Government',
        country: 'Australia',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 45000,
        currency: 'AUD',
        deadline: new Date('2026-06-30'),
        description: 'Merit-based scholarships for international students to undertake postgraduate study in Australia.',
        eligibility: {
            requirements: ['Excellent academic record', 'Admitted to Australian university'],
            gpaMin: 3.5,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'CV', 'References', 'Study plan'],
            tests: ['IELTS (6.5)']
        },
        benefits: {
            coverage: ['Living allowance (AUD 3,000/month)', 'Travel allowance', 'Health insurance', 'Establishment allowance'],
            duration: '2-4 years'
        },
        applicationUrl: 'https://www.education.gov.au/endeavour-scholarships-and-fellowships'
    },

    // ========== CANADA SCHOLARSHIPS ==========
    {
        name: 'Vanier Canada Graduate Scholarships',
        provider: 'Government of Canada',
        country: 'Canada',
        field: 'Health, Natural Sciences, Engineering, Social Sciences',
        degreeLevel: DegreeLevel.PHD,
        fundingType: FundingType.FULL,
        amount: 50000,
        currency: 'CAD',
        deadline: new Date('2026-11-01'),
        description: 'Prestigious doctoral scholarships to attract and retain world-class doctoral students.',
        eligibility: {
            requirements: ['Nominated by Canadian university', 'Excellent academic record', 'Leadership potential'],
            gpaMin: 3.7,
            ageLimit: null
        },
        requirements: {
            documents: ['Nomination by university', 'Research proposal', 'Academic transcripts', 'References', 'Leadership statement'],
            tests: ['English or French proficiency']
        },
        benefits: {
            coverage: ['CAD 50,000 per year for 3 years'],
            duration: '3 years'
        },
        applicationUrl: 'https://vanier.gc.ca/en/home-accueil.html'
    },
    {
        name: 'Trudeau Foundation Scholarships',
        provider: 'Pierre Elliott Trudeau Foundation',
        country: 'Canada',
        field: 'Social Sciences, Humanities',
        degreeLevel: DegreeLevel.PHD,
        fundingType: FundingType.FULL,
        amount: 60000,
        currency: 'CAD',
        deadline: new Date('2026-12-01'),
        description: 'Doctoral scholarships for outstanding students pursuing research in social sciences and humanities.',
        eligibility: {
            requirements: ['First or second year of PhD', 'Research on public policy issues', 'Leadership potential'],
            gpaMin: 3.7,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Research proposal', 'Academic records', 'References', 'Public engagement plan'],
            tests: ['English or French proficiency']
        },
        benefits: {
            coverage: ['CAD 60,000 per year', 'Travel allowance (CAD 20,000)', 'Mentorship', 'Networking opportunities'],
            duration: '3 years'
        },
        applicationUrl: 'https://www.trudeaufoundation.ca/scholarships'
    },

    // ========== JAPAN SCHOLARSHIPS ==========
    {
        name: 'MEXT Scholarship (Japanese Government)',
        provider: 'Japanese Ministry of Education',
        country: 'Japan',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 25000,
        currency: 'USD',
        deadline: new Date('2026-05-31'),
        description: 'Japanese Government scholarships for international students to study at Japanese universities.',
        eligibility: {
            requirements: ['Excellent academic record', 'Under 35 years old', 'Good health'],
            gpaMin: 3.0,
            ageLimit: 35
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'Research plan', 'Health certificate', 'References'],
            tests: ['Japanese or English proficiency']
        },
        benefits: {
            coverage: ['Monthly allowance (¥144,000-¥145,000)', 'Full tuition', 'Airfare', 'No tuition fees'],
            duration: '2-5 years'
        },
        applicationUrl: 'https://www.mext.go.jp/en/policy/education/highered/title02/detail02/sdetail02/1373897.htm'
    },

    // ========== SOUTH KOREA SCHOLARSHIPS ==========
    {
        name: 'Korean Government Scholarship Program (KGSP)',
        provider: 'Korean Government',
        country: 'South Korea',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 30000,
        currency: 'USD',
        deadline: new Date('2027-02-28'),
        description: 'Full scholarships for international students to pursue degrees at Korean universities.',
        eligibility: {
            requirements: ['Under 40 years old', 'Bachelor\'s degree', 'Good health', 'GPA 2.64/4.0 or above'],
            gpaMin: 2.64,
            ageLimit: 40
        },
        requirements: {
            documents: ['Application form', 'Study plan', 'Academic transcripts', 'References', 'Health certificate'],
            tests: ['TOPIK (Korean) or English proficiency']
        },
        benefits: {
            coverage: ['Full tuition', 'Monthly allowance (KRW 900,000)', 'Airfare', 'Korean language training', 'Medical insurance'],
            duration: '2-5 years (including language training)'
        },
        applicationUrl: 'https://www.studyinkorea.go.kr/en/sub/gks/allnew_invite.do'
    },

    // ========== CHINA SCHOLARSHIPS ==========
    {
        name: 'Chinese Government Scholarship',
        provider: 'Chinese Government',
        country: 'China',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 20000,
        currency: 'USD',
        deadline: new Date('2027-03-31'),
        description: 'Full scholarships for international students to study at Chinese universities.',
        eligibility: {
            requirements: ['Non-Chinese citizen', 'Good health', 'Under 35 (Master\'s) or 40 (PhD)', 'Bachelor\'s degree'],
            gpaMin: 3.0,
            ageLimit: 40
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'Study plan', 'References', 'Health certificate'],
            tests: ['Chinese (HSK) or English proficiency']
        },
        benefits: {
            coverage: ['Full tuition', 'Monthly stipend (CNY 3,000-3,500)', 'Accommodation', 'Medical insurance'],
            duration: '2-4 years'
        },
        applicationUrl: 'https://www.campuschina.org/'
    },

    // ========== SINGAPORE SCHOLARSHIPS ==========
    {
        name: 'Singapore International Graduate Award (SINGA)',
        provider: 'Agency for Science, Technology and Research',
        country: 'Singapore',
        field: 'Science, Engineering, Technology',
        degreeLevel: DegreeLevel.PHD,
        fundingType: FundingType.FULL,
        amount: 40000,
        currency: 'SGD',
        deadline: new Date('2026-06-01'),
        description: 'PhD scholarships for international students to pursue research in Singapore.',
        eligibility: {
            requirements: ['Excellent academic record', 'Passion for research', 'Good communication skills'],
            gpaMin: 3.5,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'Research proposal', 'References', 'CV'],
            tests: ['TOEFL/IELTS/GRE']
        },
        benefits: {
            coverage: ['Monthly stipend (SGD 2,000-2,500)', 'Full tuition', 'Airfare', 'Settling allowance'],
            duration: '4 years'
        },
        applicationUrl: 'https://www.a-star.edu.sg/Scholarships/for-graduate-studies/singapore-international-graduate-award-singa'
    },

    // ========== EU SCHOLARSHIPS ==========
    {
        name: 'Erasmus Mundus Joint Master Degrees',
        provider: 'European Commission',
        country: 'European Union',
        field: 'Various Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 48000,
        currency: 'EUR',
        deadline: new Date('2027-01-15'),
        description: 'Prestigious international Master\'s programs jointly delivered by consortia of European universities.',
        eligibility: {
            requirements: ['Bachelor\'s degree', 'Excellent academic record', 'Meet program-specific requirements'],
            gpaMin: 3.3,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'Motivation letter', 'CV', 'References'],
            tests: ['English proficiency (varies by program)']
        },
        benefits: {
            coverage: ['Monthly allowance (€1,400)', 'Tuition fees', 'Travel costs', 'Installation costs'],
            duration: '1-2 years'
        },
        applicationUrl: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en'
    },

    // ========== ADDITIONAL SCHOLARSHIPS ==========
    {
        name: 'Rotary Peace Fellowship',
        provider: 'Rotary Foundation',
        country: 'Multiple Countries',
        field: 'Peace and Conflict Resolution',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 75000,
        currency: 'USD',
        deadline: new Date('2026-05-15'),
        description: 'Fellowships for leaders committed to peace to pursue Master\'s degrees at Rotary Peace Centers worldwide.',
        eligibility: {
            requirements: ['Proficiency in English', 'Relevant work experience', 'Commitment to peace', 'Leadership potential'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Essays', 'References', 'Academic transcripts', 'Work experience proof'],
            tests: ['TOEFL/IELTS']
        },
        benefits: {
            coverage: ['Full tuition', 'Room and board', 'Transportation', 'Internship expenses'],
            duration: '15-24 months'
        },
        applicationUrl: 'https://www.rotary.org/en/our-programs/peace-fellowships'
    },
    {
        name: 'Joint Japan World Bank Graduate Scholarship',
        provider: 'World Bank',
        country: 'Multiple Countries',
        field: 'Development-Related Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 50000,
        currency: 'USD',
        deadline: new Date('2027-04-11'),
        description: 'Scholarships for professionals from developing countries to pursue development-related studies.',
        eligibility: {
            requirements: ['From developing country', '3+ years work experience', 'Bachelor\'s degree', 'Return commitment'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Academic records', 'Work certificates', 'Essays', 'References'],
            tests: ['TOEFL/IELTS/GRE as required']
        },
        benefits: {
            coverage: ['Full tuition', 'Monthly stipend', 'Airfare', 'Health insurance', 'Book allowance'],
            duration: '1-2 years'
        },
        applicationUrl: 'https://www.worldbank.org/en/programs/scholarships'
    },
    {
        name: 'ADB-Japan Scholarship Program',
        provider: 'Asian Development Bank',
        country: 'Multiple Asian Countries',
        field: 'Economics, Management, Science, Technology',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.FULL,
        amount: 35000,
        currency: 'USD',
        deadline: new Date('2026-07-31'),
        description: 'Scholarships for students from ADB member countries to pursue postgraduate studies in economics, management, science, and technology.',
        eligibility: {
            requirements: ['From ADB member country', 'Bachelor\'s degree', '2+ years work experience', 'Return commitment'],
            gpaMin: 3.0,
            ageLimit: 35
        },
        requirements: {
            documents: ['ADB-JSP application', 'Academic transcripts', 'Work certificates', 'References', 'Admission letter'],
            tests: ['TOEFL/IELTS']
        },
        benefits: {
            coverage: ['Full tuition', 'Monthly subsistence', 'Housing allowance', 'Books', 'Medical insurance', 'Travel'],
            duration: '1-2 years'
        },
        applicationUrl: 'https://www.adb.org/work-with-us/careers/japan-scholarship-program'
    },
    {
        name: 'Aga Khan Foundation International Scholarship',
        provider: 'Aga Khan Foundation',
        country: 'Multiple Countries',
        field: 'All Fields',
        degreeLevel: DegreeLevel.MASTERS,
        fundingType: FundingType.PARTIAL,
        amount: 20000,
        currency: 'USD',
        deadline: new Date('2027-03-31'),
        description: 'Need-based scholarships for outstanding students from select developing countries with no other means of financing their studies.',
        eligibility: {
            requirements: ['From eligible country', 'Excellent academic record', 'Financial need', 'Admission to top university'],
            gpaMin: 3.5,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Financial documents', 'Academic transcripts', 'Admission letter', 'References'],
            tests: ['As required by university']
        },
        benefits: {
            coverage: ['50% grant, 50% loan (interest-free during study)'],
            duration: '1-2 years'
        },
        applicationUrl: 'https://www.akdn.org/our-agencies/aga-khan-foundation/international-scholarship-programme'
    },
    {
        name: 'Mastercard Foundation Scholars Program',
        provider: 'Mastercard Foundation',
        country: 'Multiple Countries',
        field: 'All Fields',
        degreeLevel: DegreeLevel.BOTH,
        fundingType: FundingType.FULL,
        amount: 60000,
        currency: 'USD',
        deadline: new Date('2026-11-30'),
        description: 'Comprehensive scholarship for academically talented yet economically disadvantaged young people from Africa.',
        eligibility: {
            requirements: ['From Sub-Saharan Africa', 'Demonstrated financial need', 'Academic excellence', 'Leadership potential'],
            gpaMin: 3.0,
            ageLimit: null
        },
        requirements: {
            documents: ['Application form', 'Academic transcripts', 'Financial documents', 'Essays', 'References'],
            tests: ['TOEFL/IELTS as required']
        },
        benefits: {
            coverage: ['Full tuition', 'Accommodation', 'Books', 'Living expenses', 'Travel', 'Mentorship', 'Leadership development'],
            duration: '2-4 years'
        },
        applicationUrl: 'https://mastercardfdn.org/all/scholars/'
    }
];

async function main() {
    console.log('Starting to seed database...');

    // Clear existing data
    await prisma.application.deleteMany();
    await prisma.savedScholarship.deleteMany();
    await prisma.scholarship.deleteMany();
    await prisma.user.deleteMany();

    console.log('Cleared existing data');

    // Insert scholarships
    for (const scholarship of scholarships) {
        await prisma.scholarship.create({
            data: scholarship
        });
    }

    console.log(`✅ Successfully seeded ${scholarships.length} scholarships`);

    // Get count by country
    const countries = await prisma.scholarship.groupBy({
        by: ['country'],
        _count: true
    });

    console.log('\n📊 Scholarships by country:');
    countries.forEach(({ country, _count }) => {
        console.log(`  ${country}: ${_count}`);
    });

    console.log('\n✨ Database seeding completed!');
}

main()
    .catch((e) => {
        console.error('Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
