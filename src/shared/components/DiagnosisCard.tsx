import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface DiagnosisCardProps {
    rank: number;
    name: string;
    likelihood: number; // 0-100
    explanation: string;
    learnMore?: string;
    className?: string;
}

export function DiagnosisCard({
    rank,
    name,
    likelihood,
    explanation,
    learnMore,
    className = '',
}: DiagnosisCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    // Get color based on likelihood
    const getColor = () => {
        if (likelihood >= 80) return { bg: 'bg-red-500', light: 'bg-red-100' };
        if (likelihood >= 60) return { bg: 'bg-orange-500', light: 'bg-orange-100' };
        if (likelihood >= 40) return { bg: 'bg-amber-500', light: 'bg-amber-100' };
        return { bg: 'bg-green-500', light: 'bg-green-100' };
    };

    const colors = getColor();

    return (
        <div className={`bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden ${className}`}>
            <div className="p-4">
                {/* Header */}
                <div className="flex items-start gap-3">
                    {/* Rank */}
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                        <span className="font-bold text-slate-600">{rank}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                        {/* Name */}
                        <h4 className="font-semibold text-gray-900">{name}</h4>

                        {/* Likelihood bar */}
                        <div className="mt-2 flex items-center gap-3">
                            <div className={`flex-1 h-2 rounded-full ${colors.light}`}>
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${colors.bg}`}
                                    style={{ width: `${likelihood}%` }}
                                />
                            </div>
                            <span className="text-sm font-semibold text-gray-700 min-w-[3rem] text-right">
                                {likelihood}%
                            </span>
                        </div>

                        {/* Explanation */}
                        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                            {explanation}
                        </p>
                    </div>
                </div>

                {/* Learn More */}
                {learnMore && (
                    <div className="mt-3">
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
                        >
                            {isExpanded ? (
                                <>
                                    <ChevronUp size={16} />
                                    <span>Hide details</span>
                                </>
                            ) : (
                                <>
                                    <ChevronDown size={16} />
                                    <span>Learn more</span>
                                </>
                            )}
                        </button>

                        {isExpanded && (
                            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                                    {learnMore}
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default DiagnosisCard;
