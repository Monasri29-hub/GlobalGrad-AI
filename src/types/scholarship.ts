/**
 * Core type definitions for GlobalGrad AI platform
 */

export interface Scholarship {
    id: string;
    name: string;
    university: string;
    country: string;
    region: string; // e.g., "Europe", "North America", "Asia"
    field: string[]; // e.g., ["Computer Science", "Engineering", "All Fields"]
    coverage: ScholarshipCoverage;
    description: string;
    eligibilityRequirements: EligibilityRequirements;
    requiredDocuments: string[];
    deadline: string; // ISO date string
    applicationUrl: string;
    logoUrl?: string;
    tags: string[]; // e.g., ["STEM", "Women in Tech", "Developing Countries"]
    createdAt: string;
    updatedAt: string;
}

export interface ScholarshipCoverage {
    tuition: boolean; // Should always be true for our platform
    stipend: boolean;
    housing: boolean;
    travel: boolean;
    insurance: boolean;
    description: string; // e.g., "Full tuition + €1,200/month stipend"
}

export interface EligibilityRequirements {
    minGPA?: number; // e.g., 3.0 on 4.0 scale
    gpaScale?: number; // e.g., 4.0 or 10.0
    countries?: string[]; // Eligible countries, empty means all
    excludedCountries?: string[]; // Countries not eligible
    languageRequirements?: LanguageRequirement[];
    degreeLevel: "Bachelor" | "Master" | "PhD" | "Any";
    workExperience?: string; // e.g., "2+ years preferred"
    ageLimit?: number;
    otherCriteria?: string[];
}

export interface LanguageRequirement {
    language: string; // e.g., "English", "German"
    tests: TestRequirement[];
}

export interface TestRequirement {
    name: string; // e.g., "TOEFL", "IELTS", "GRE"
    minScore?: string; // e.g., "100", "7.0"
    required: boolean;
}

export interface UserProfile {
    id?: string;
    email?: string;
    personalInfo: {
        firstName: string;
        lastName: string;
        country: string;
        dateOfBirth?: string;
    };
    academicInfo: {
        currentDegree: "Bachelor" | "Master" | "PhD" | "Other";
        fieldOfStudy: string;
        gpa: number;
        gpaScale: number;
        institution: string;
        graduationYear: number;
    };
    testScores: {
        toefl?: number;
        ielts?: number;
        gre?: {
            verbal: number;
            quantitative: number;
            analytical: number;
        };
        gmat?: number;
    };
    preferences: {
        targetCountries: string[];
        targetFields: string[];
        degreeLevel: "Master" | "PhD";
    };
    workExperience?: {
        years: number;
        field: string;
    };
    createdAt?: string;
    updatedAt?: string;
}

export interface MatchResult {
    scholarship: Scholarship;
    matchPercentage: number;
    matchReasons: MatchReason[];
    missingRequirements: string[];
}

export interface MatchReason {
    category: "field" | "country" | "gpa" | "language" | "other";
    description: string;
    weight: number; // Contribution to match percentage
}

export interface ApplicationStatus {
    id: string;
    userId: string;
    scholarshipId: string;
    scholarship?: Scholarship; // Populated when fetched
    status: "interested" | "preparing" | "applied" | "interview" | "accepted" | "rejected" | "withdrawn";
    documents: DocumentStatus[];
    notes?: string;
    applicationDate?: string;
    resultDate?: string;
    createdAt: string;
    updatedAt: string;
}

export interface DocumentStatus {
    name: string; // e.g., "Statement of Purpose", "Letter of Recommendation 1"
    required: boolean;
    completed: boolean;
    uploadedAt?: string;
}

export type ScholarshipFilters = {
    countries?: string[];
    fields?: string[];
    regions?: string[];
    hasStipend?: boolean;
    hasHousing?: boolean;
    deadlineAfter?: string; // ISO date
    deadlineBefore?: string; // ISO date
    search?: string; // Text search
};

export type SortOption = "match" | "deadline" | "name" | "country";
export type SortOrder = "asc" | "desc";
