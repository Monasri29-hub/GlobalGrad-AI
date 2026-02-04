import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'glass' | 'premium';
    hover?: boolean;
}

export function Card({ children, className, variant = 'default', hover = true }: CardProps) {
    const baseStyles = 'rounded-xl overflow-hidden transition-smooth';

    const variants = {
        default: 'bg-white border border-secondary-200 shadow-md',
        glass: 'glass shadow-glass',
        premium: 'bg-gradient-ocean text-white shadow-premium',
    };

    const hoverStyles = hover ? 'hover:shadow-xl hover:-translate-y-1' : '';

    return (
        <div className={cn(baseStyles, variants[variant], hoverStyles, className)}>
            {children}
        </div>
    );
}

interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
    return (
        <div className={cn('px-6 py-4 border-b border-secondary-200', className)}>
            {children}
        </div>
    );
}

interface CardBodyProps {
    children: React.ReactNode;
    className?: string;
}

export function CardBody({ children, className }: CardBodyProps) {
    return (
        <div className={cn('px-6 py-4', className)}>
            {children}
        </div>
    );
}

interface CardFooterProps {
    children: React.ReactNode;
    className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
    return (
        <div className={cn('px-6 py-4 bg-secondary-50 border-t border-secondary-200', className)}>
            {children}
        </div>
    );
}
