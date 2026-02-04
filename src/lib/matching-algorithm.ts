import { Scholarship, UserProfile, MatchResult, MatchReason } from '@/types/scholarship';
import { normalizeGPA } from './utils';

/**
 * Smart matching algorithm that calculates eligibility percentage
 * based on multiple weighted criteria
 */

const WEIGHTS = {
    field: 0.30,        // 30% - Field of study alignment
    country: 0.25,      // 25% - Country eligibility
    gpa: 0.20,          // 20% - GPA requirements
    language: 0.15,     // 15% - Language proficiency
    other: 0.10         // 10% - Other criteria (age, work experience, etc.)
};

export function calculateMatch(
    scholarship: Scholarship,
    userProfile: UserProfile
): MatchResult {
    const matchReasons: MatchReason[] = [];
    const missingRequirements: string[] = [];
    let totalScore = 0;

    // 1. Field of Study Match (30%)
    const fieldScore = calculateFieldMatch(scholarship, userProfile, matchReasons, missingRequirements);
    totalScore += fieldScore * WEIGHTS.field;

    // 2. Country Eligibility (25%)
    const countryScore = calculateCountryMatch(scholarship, userProfile, matchReasons, missingRequirements);
    totalScore += countryScore * WEIGHTS.country;

    // 3. GPA Requirements (20%)
    const gpaScore = calculateGPAMatch(scholarship, userProfile, matchReasons, missingRequirements);
    totalScore += gpaScore * WEIGHTS.gpa;

    // 4. Language Proficiency (15%)
    const languageScore = calculateLanguageMatch(scholarship, userProfile, matchReasons, missingRequirements);
    totalScore += languageScore * WEIGHTS.language;

    // 5. Other Criteria (10%)
    const otherScore = calculateOtherMatch(scholarship, userProfile, matchReasons, missingRequirements);
    totalScore += otherScore * WEIGHTS.other;

    const matchPercentage = Math.round(totalScore * 100);

    return {
        scholarship,
        matchPercentage,
        matchReasons,
        missingRequirements
    };
}

function calculateFieldMatch(
    scholarship: Scholarship,
    userProfile: UserProfile,
    matchReasons: MatchReason[],
    missingRequirements: string[]
): number {
    const userField = userProfile.academicInfo.fieldOfStudy.toLowerCase();
    const scholarshipFields = scholarship.field.map(f => f.toLowerCase());

    // Perfect match: "All Fields" or exact field match
    if (scholarshipFields.includes('all fields')) {
        matchReasons.push({
            category: 'field',
            description: 'Open to all fields of study',
            weight: WEIGHTS.field * 100
        });
        return 1.0;
    }

    // Check for exact match
    const exactMatch = scholarshipFields.some((field: string) =>
        field.includes(userField) || userField.includes(field)
    );

    if (exactMatch) {
        matchReasons.push({
            category: 'field',
            description: `Perfect match for ${userProfile.academicInfo.fieldOfStudy}`,
            weight: WEIGHTS.field * 100
        });
        return 1.0;
    }

    // Check for related fields (partial match)
    const relatedFields = getRelatedFields(userField);
    const partialMatch = scholarshipFields.some(field =>
        relatedFields.some(related => field.includes(related) || related.includes(field))
    );

    if (partialMatch) {
        matchReasons.push({
            category: 'field',
            description: 'Related field of study',
            weight: WEIGHTS.field * 60
        });
        return 0.6;
    }

    missingRequirements.push(`Field of study mismatch: Scholarship is for ${scholarship.field.join(', ')}`);
    return 0;
}

function calculateCountryMatch(
    scholarship: Scholarship,
    userProfile: UserProfile,
    matchReasons: MatchReason[],
    missingRequirements: string[]
): number {
    const userCountry = userProfile.personalInfo.country;
    const req = scholarship.eligibilityRequirements;

    // Check if country is excluded
    if (req.excludedCountries && req.excludedCountries.includes(userCountry)) {
        missingRequirements.push(`Not available for students from ${userCountry}`);
        return 0;
    }

    // If no specific country requirements, all countries are eligible
    if (!req.countries || req.countries.length === 0) {
        matchReasons.push({
            category: 'country',
            description: 'Open to all countries',
            weight: WEIGHTS.country * 100
        });
        return 1.0;
    }

    // Check if user's country is in the eligible list
    const isEligible = req.countries.some((country: string) =>
        country.toLowerCase().includes(userCountry.toLowerCase()) ||
        userCountry.toLowerCase().includes(country.toLowerCase()) ||
        country.toLowerCase().includes('developing') // Special case for developing countries
    );

    if (isEligible) {
        matchReasons.push({
            category: 'country',
            description: `Available for students from ${userCountry}`,
            weight: WEIGHTS.country * 100
        });
        return 1.0;
    }

    missingRequirements.push(`Not available for students from ${userCountry}`);
    return 0;
}

function calculateGPAMatch(
    scholarship: Scholarship,
    userProfile: UserProfile,
    matchReasons: MatchReason[],
    missingRequirements: string[]
): number {
    const req = scholarship.eligibilityRequirements;

    // If no GPA requirement, full score
    if (!req.minGPA) {
        matchReasons.push({
            category: 'gpa',
            description: 'No minimum GPA requirement',
            weight: WEIGHTS.gpa * 100
        });
        return 1.0;
    }

    // Normalize both GPAs to 4.0 scale
    const userGPA = normalizeGPA(
        userProfile.academicInfo.gpa,
        userProfile.academicInfo.gpaScale
    );
    const requiredGPA = req.gpaScale
        ? normalizeGPA(req.minGPA, req.gpaScale)
        : req.minGPA;

    if (userGPA >= requiredGPA) {
        const difference = userGPA - requiredGPA;
        if (difference >= 0.5) {
            matchReasons.push({
                category: 'gpa',
                description: `GPA significantly exceeds requirement (${userGPA.toFixed(2)} vs ${requiredGPA.toFixed(2)})`,
                weight: WEIGHTS.gpa * 100
            });
            return 1.0;
        } else {
            matchReasons.push({
                category: 'gpa',
                description: `GPA meets requirement (${userGPA.toFixed(2)} vs ${requiredGPA.toFixed(2)})`,
                weight: WEIGHTS.gpa * 100
            });
            return 1.0;
        }
    }

    // GPA is below requirement
    const deficit = requiredGPA - userGPA;
    if (deficit <= 0.2) {
        matchReasons.push({
            category: 'gpa',
            description: `GPA slightly below requirement (${userGPA.toFixed(2)} vs ${requiredGPA.toFixed(2)})`,
            weight: WEIGHTS.gpa * 70
        });
        return 0.7;
    }

    missingRequirements.push(`GPA below requirement: Need ${requiredGPA.toFixed(2)}, have ${userGPA.toFixed(2)}`);
    return 0;
}

function calculateLanguageMatch(
    scholarship: Scholarship,
    userProfile: UserProfile,
    matchReasons: MatchReason[],
    missingRequirements: string[]
): number {
    const req = scholarship.eligibilityRequirements;

    // If no language requirements, full score
    if (!req.languageRequirements || req.languageRequirements.length === 0) {
        matchReasons.push({
            category: 'language',
            description: 'No language test required',
            weight: WEIGHTS.language * 100
        });
        return 1.0;
    }

    let bestScore = 0;
    let bestMatch = '';

    for (const langReq of req.languageRequirements) {
        for (const test of langReq.tests) {
            const testName = test.name.toLowerCase();
            const userScore = getUserTestScore(testName, userProfile);

            if (userScore === null) {
                if (test.required) {
                    continue; // Required test not taken
                } else {
                    // Optional test, give partial credit
                    bestScore = Math.max(bestScore, 0.5);
                    bestMatch = `${test.name} not required`;
                }
            } else {
                const minScore = parseFloat(test.minScore || '0');
                if (userScore >= minScore) {
                    bestScore = 1.0;
                    bestMatch = `${test.name} score meets requirement (${userScore} >= ${minScore})`;
                    break;
                } else {
                    const ratio = userScore / minScore;
                    if (ratio >= 0.9) {
                        bestScore = Math.max(bestScore, 0.8);
                        bestMatch = `${test.name} score close to requirement (${userScore} vs ${minScore})`;
                    }
                }
            }
        }
        if (bestScore === 1.0) break;
    }

    if (bestScore > 0) {
        matchReasons.push({
            category: 'language',
            description: bestMatch,
            weight: WEIGHTS.language * bestScore * 100
        });
        return bestScore;
    }

    missingRequirements.push('Language proficiency requirements not met');
    return 0;
}

function calculateOtherMatch(
    scholarship: Scholarship,
    userProfile: UserProfile,
    matchReasons: MatchReason[],
    missingRequirements: string[]
): number {
    const req = scholarship.eligibilityRequirements;
    let score = 1.0;
    const issues: string[] = [];

    // Check age limit
    if (req.ageLimit && userProfile.personalInfo.dateOfBirth) {
        const age = calculateAge(userProfile.personalInfo.dateOfBirth);
        if (age > req.ageLimit) {
            issues.push(`Age limit exceeded (${age} > ${req.ageLimit})`);
            score *= 0;
        }
    }

    // Check work experience
    if (req.workExperience) {
        if (!userProfile.workExperience) {
            if (req.workExperience.includes('required')) {
                issues.push('Work experience required but not provided');
                score *= 0.5;
            } else {
                issues.push('Work experience preferred');
                score *= 0.8;
            }
        } else {
            matchReasons.push({
                category: 'other',
                description: `Has ${userProfile.workExperience.years} years work experience`,
                weight: WEIGHTS.other * 100
            });
        }
    }

    if (issues.length > 0) {
        missingRequirements.push(...issues);
    }

    if (score === 1.0 && matchReasons.filter(r => r.category === 'other').length === 0) {
        matchReasons.push({
            category: 'other',
            description: 'Meets all additional criteria',
            weight: WEIGHTS.other * 100
        });
    }

    return score;
}

// Helper functions

function getRelatedFields(field: string): string[] {
    const fieldMap: Record<string, string[]> = {
        'computer science': ['software engineering', 'information technology', 'data science', 'artificial intelligence'],
        'engineering': ['mechanical', 'electrical', 'civil', 'chemical', 'computer science'],
        'business': ['management', 'economics', 'finance', 'marketing'],
        'biology': ['biotechnology', 'life sciences', 'biomedical'],
        'physics': ['astronomy', 'astrophysics', 'applied physics'],
        'chemistry': ['biochemistry', 'chemical engineering'],
        'mathematics': ['statistics', 'data science', 'applied mathematics'],
    };

    for (const [key, related] of Object.entries(fieldMap)) {
        if (field.includes(key)) return related;
        if (related.some(r => field.includes(r))) return [key, ...related];
    }

    return [];
}

function getUserTestScore(testName: string, userProfile: UserProfile): number | null {
    const scores = userProfile.testScores;

    if (testName.includes('toefl')) return scores.toefl || null;
    if (testName.includes('ielts')) return scores.ielts || null;
    if (testName.includes('gre') && scores.gre) {
        // Return average of GRE sections
        return (scores.gre.verbal + scores.gre.quantitative) / 2;
    }
    if (testName.includes('gmat')) return scores.gmat || null;

    return null;
}

function calculateAge(dateOfBirth: string): number {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age;
}

/**
 * Rank scholarships by match percentage
 */
export function rankScholarships(
    scholarships: Scholarship[],
    userProfile: UserProfile
): MatchResult[] {
    return scholarships
        .map(scholarship => calculateMatch(scholarship, userProfile))
        .sort((a, b) => b.matchPercentage - a.matchPercentage);
}
