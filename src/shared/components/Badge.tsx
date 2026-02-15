import { ReactNode } from 'react';

type BadgeStatus = 'urgent' | 'moderate' | 'routine' | 'info' | 'neutral';
type BadgeSize = 'sm' | 'md';

interface BadgeProps {
    status: BadgeStatus;
    size?: BadgeSize;
    children: ReactNode;
    className?: string;
}

const statusStyles: Record<BadgeStatus, string> = {
    urgent: 'bg-red-100 text-red-800 border-red-200',
    moderate: 'bg-amber-100 text-amber-800 border-amber-200',
    routine: 'bg-green-100 text-green-800 border-green-200',
    info: 'bg-blue-100 text-blue-800 border-blue-200',
    neutral: 'bg-gray-100 text-gray-700 border-gray-200',
};

const sizeStyles: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
};

export function Badge({
    status,
    size = 'md',
    children,
    className = '',
}: BadgeProps) {
    return (
        <span
            className={`
        inline-flex items-center font-medium rounded-full border
        ${statusStyles[status]}
        ${sizeStyles[size]}
        ${className}
      `}
        >
            {children}
        </span>
    );
}

export default Badge;
