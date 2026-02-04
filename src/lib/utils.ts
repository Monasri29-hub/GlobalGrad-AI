import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Format date to readable string
 */
export function formatDate(date: string | Date): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Calculate days until deadline
 */
export function daysUntilDeadline(deadline: string): number {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Format deadline with urgency indicator
 */
export function formatDeadline(deadline: string): {
    text: string;
    urgency: 'high' | 'medium' | 'low';
} {
    const days = daysUntilDeadline(deadline);

    if (days < 0) {
        return { text: 'Closed', urgency: 'high' };
    } else if (days === 0) {
        return { text: 'Today!', urgency: 'high' };
    } else if (days === 1) {
        return { text: 'Tomorrow', urgency: 'high' };
    } else if (days <= 7) {
        return { text: `${days} days left`, urgency: 'high' };
    } else if (days <= 30) {
        return { text: `${days} days left`, urgency: 'medium' };
    } else {
        return { text: formatDate(deadline), urgency: 'low' };
    }
}

/**
 * Truncate text to specified length
 */
export function truncate(text: string, length: number): string {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
}

/**
 * Generate unique ID
 */
export function generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Normalize GPA to 4.0 scale
 */
export function normalizeGPA(gpa: number, scale: number): number {
    if (scale === 4.0) return gpa;
    return (gpa / scale) * 4.0;
}

/**
 * Get country flag emoji
 */
export function getCountryFlag(countryCode: string): string {
    const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
}

/**
 * Format currency
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}
