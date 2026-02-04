/**
 * Type definitions for AI Admissions Concierge chatbot
 */

import { Scholarship } from './scholarship';

export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: string;
    scholarshipRecommendations?: Scholarship[];
    documentChecklist?: DocumentChecklistItem[];
    metadata?: ChatMessageMetadata;
}

export interface DocumentChecklistItem {
    name: string;
    description: string;
    required: boolean;
    tips?: string[];
    deadline?: string;
}

export interface ChatMessageMetadata {
    intent?: ChatIntent;
    extractedInfo?: {
        field?: string;
        country?: string;
        degreeLevel?: string;
        preferences?: string[];
    };
    confidence?: number;
}

export type ChatIntent =
    | 'search_scholarships'
    | 'get_requirements'
    | 'document_checklist'
    | 'eligibility_check'
    | 'application_help'
    | 'general_question';

export interface ChatContext {
    userId?: string;
    userProfile?: {
        field?: string;
        country?: string;
        gpa?: number;
        targetCountries?: string[];
    };
    conversationHistory: ChatMessage[];
    currentScholarship?: Scholarship;
}

export interface ChatResponse {
    message: ChatMessage;
    suggestedPrompts?: string[];
    actions?: ChatAction[];
}

export interface ChatAction {
    type: 'view_scholarship' | 'save_scholarship' | 'start_application' | 'update_profile';
    label: string;
    data: any;
}

export interface StreamingChatResponse {
    content: string;
    done: boolean;
    scholarshipIds?: string[];
    documentChecklist?: DocumentChecklistItem[];
}
