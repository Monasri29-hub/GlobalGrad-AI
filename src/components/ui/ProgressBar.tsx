import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
    value: number; // 0-100
    max?: number;
    label?: string;
    showPercentage?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'primary' | 'success' | 'warning' | 'danger';
    className?: string;
}

export function ProgressBar({
    value,
    max = 100,
    label,
    showPercentage = true,
    size = 'md',
    variant = 'primary',
    className
}: ProgressBarProps) {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const sizes = {
        sm: 'h-2',
        md: 'h-3',
        lg: 'h-4',
    };

    const variants = {
        primary: 'bg-primary-600',
        success: 'bg-success',
        warning: 'bg-warning',
        danger: 'bg-danger',
    };

    return (
        <div className={cn('w-full', className)}>
            {(label || showPercentage) && (
                <div className="flex justify-between items-center mb-2">
                    {label && <span className="text-sm font-medium text-secondary-700">{label}</span>}
                    {showPercentage && (
                        <span className="text-sm font-semibold text-secondary-900">
                            {Math.round(percentage)}%
                        </span>
                    )}
                </div>
            )}
            <div className={cn('w-full bg-secondary-200 rounded-full overflow-hidden', sizes[size])}>
                <div
                    className={cn(
                        'h-full rounded-full transition-all duration-500 ease-out',
                        variants[variant]
                    )}
                    style={{ width: `${percentage}%` }}
                    role="progressbar"
                    aria-valuenow={value}
                    aria-valuemin={0}
                    aria-valuemax={max}
                />
            </div>
        </div>
    );
}
