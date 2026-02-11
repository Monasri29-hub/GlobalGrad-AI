export interface User {
    id: string;
    email: string;
    name: string;
    createdAt: string;

    // Profile fields
    nationality?: string;
    fieldOfStudy?: string;
    degreeLevel?: 'Bachelor' | 'Master' | 'PhD';
    gpa?: number;
    gpaScale?: number;
    workExperience?: number; // years
    targetCountries?: string[];

    // Test scores
    toeflScore?: number;
    ieltsScore?: number;
    greScore?: number;
    gmatScore?: number;

    // Preferences
    savedScholarships?: string[]; // scholarship IDs

    // Profile completion
    profileComplete?: boolean;
    profileCompletionPercentage?: number;
}

export interface UserProfile {
    // Basic Info
    name: string;
    email: string;
    nationality?: string;
    dateOfBirth?: string;

    // Academic Details
    fieldOfStudy?: string;
    degreeLevel?: 'Bachelor' | 'Master' | 'PhD';
    currentGPA?: number;
    gpaScale?: number;
    universityName?: string;

    // Test Scores
    toeflScore?: number;
    ieltsScore?: number;
    greScore?: number;
    gmatScore?: number;

    // Preferences
    targetCountries?: string[];
    preferredFields?: string[];
    workExperience?: number;

    // Saved data
    savedScholarships?: string[];
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface SignupData {
    name: string;
    email: string;
    password: string;
}
