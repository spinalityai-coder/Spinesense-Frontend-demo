import type { ReactNode } from 'react';

type EventType = 'injection' | 'therapy' | 'medication' | 'flare' | 'appointment' | 'imaging' | 'surgery' | 'default';

interface TimelineEventProps {
    icon?: ReactNode;
    type?: EventType;
    title: string;
    description?: ReactNode;
    timestamp: string;
    isLast?: boolean;
    className?: string;
}

const typeColors: Record<EventType, { bg: string; dot: string }> = {
    injection: { bg: 'bg-blue-100', dot: 'bg-blue-500' },
    therapy: { bg: 'bg-green-100', dot: 'bg-green-500' },
    medication: { bg: 'bg-purple-100', dot: 'bg-purple-500' },
    flare: { bg: 'bg-red-100', dot: 'bg-red-500' },
    appointment: { bg: 'bg-teal-100', dot: 'bg-teal-500' },
    imaging: { bg: 'bg-amber-100', dot: 'bg-amber-500' },
    surgery: { bg: 'bg-slate-100', dot: 'bg-slate-600' },
    default: { bg: 'bg-gray-100', dot: 'bg-gray-400' },
};

export function TimelineEvent({
    icon,
    type = 'default',
    title,
    description,
    timestamp,
    isLast = false,
    className = '',
}: TimelineEventProps) {
    const colors = typeColors[type];

    return (
        <div className={`relative flex gap-4 ${className}`}>
            {/* Line */}
            {!isLast && (
                <div className="absolute left-4 top-10 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />
            )}

            {/* Dot / Icon */}
            <div className="relative z-10 flex-shrink-0">
                {icon ? (
                    <div className={`w-8 h-8 rounded-full ${colors.bg} flex items-center justify-center`}>
                        {icon}
                    </div>
                ) : (
                    <div className={`w-3 h-3 mt-1.5 rounded-full ${colors.dot} ring-4 ring-white`} />
                )}
            </div>

            {/* Content */}
            <div className={`flex-1 pb-6 ${isLast ? '' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h4 className="font-medium text-gray-900">{title}</h4>
                        {description && (
                            <p className="mt-1 text-sm text-gray-600">{description}</p>
                        )}
                    </div>
                    <time className="flex-shrink-0 text-xs text-gray-400 font-medium">
                        {timestamp}
                    </time>
                </div>
            </div>
        </div>
    );
}

export default TimelineEvent;
