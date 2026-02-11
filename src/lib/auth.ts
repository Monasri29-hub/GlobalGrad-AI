import bcrypt from 'bcryptjs';
import { User, UserProfile } from '@/types/user';

const STORAGE_KEYS = {
    USERS: 'globalgrad_users',
    CURRENT_USER: 'globalgrad_current_user',
};

// Password hashing
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
}

// User storage (localStorage-based)
export function getAllUsers(): any[] {
    if (typeof window === 'undefined') return [];
    const users = localStorage.getItem(STORAGE_KEYS.USERS);
    return users ? JSON.parse(users) : [];
}

export function saveUser(user: any): void {
    const users = getAllUsers();
    users.push(user);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export function updateUser(userId: string, updates: Partial<User>): User | null {
    const users = getAllUsers();
    const index = users.findIndex(u => u.id === userId);

    if (index === -1) return null;

    users[index] = { ...users[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

    // Update current user if it's the same
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.id === userId) {
        setCurrentUser(users[index]);
    }

    return users[index];
}

export function findUserByEmail(email: string): any | null {
    const users = getAllUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function findUserById(id: string): any | null {
    const users = getAllUsers();
    return users.find(u => u.id === id) || null;
}

// Session management
export function setCurrentUser(user: User): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

export function getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
}

export function clearCurrentUser(): void {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

// Profile completion calculation
export function calculateProfileCompletion(user: User): number {
    const fields = [
        user.name,
        user.email,
        user.nationality,
        user.fieldOfStudy,
        user.degreeLevel,
        user.gpa,
        user.targetCountries && user.targetCountries.length > 0,
        user.toeflScore || user.ieltsScore,
    ];

    const completed = fields.filter(Boolean).length;
    return Math.round((completed / fields.length) * 100);
}

// Generate unique ID
export function generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Email validation
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Password validation
export function isValidPassword(password: string): { valid: boolean; message?: string } {
    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one lowercase letter' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one number' };
    }
    return { valid: true };
}
