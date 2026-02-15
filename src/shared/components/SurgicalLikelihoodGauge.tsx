interface SurgicalLikelihoodGaugeProps {
    score: number; // 0-100
    size?: 'sm' | 'md' | 'lg';
    showDisclaimer?: boolean;
    showLabel?: boolean;
    className?: string;
}

export function SurgicalLikelihoodGauge({
    score,
    size = 'md',
    showDisclaimer = true,
    showLabel = true,
    className = '',
}: SurgicalLikelihoodGaugeProps) {
    const clampedScore = Math.max(0, Math.min(100, score));

    // Size configurations
    const sizeConfig = {
        sm: { width: 80, stroke: 8, fontSize: 'text-xl', labelSize: 'text-xs' },
        md: { width: 120, stroke: 10, fontSize: 'text-3xl', labelSize: 'text-sm' },
        lg: { width: 160, stroke: 12, fontSize: 'text-4xl', labelSize: 'text-base' },
    };

    const config = sizeConfig[size];
    const radius = (config.width - config.stroke) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (clampedScore / 100) * circumference;

    // Get color based on score
    const getColor = () => {
        if (clampedScore < 30) return { stroke: '#22c55e', text: 'text-green-600', bg: 'bg-green-50' };
        if (clampedScore < 60) return { stroke: '#eab308', text: 'text-yellow-600', bg: 'bg-yellow-50' };
        if (clampedScore < 80) return { stroke: '#f97316', text: 'text-orange-600', bg: 'bg-orange-50' };
        return { stroke: '#dc2626', text: 'text-red-600', bg: 'bg-red-50' };
    };

    const colors = getColor();

    return (
        <div className={`flex flex-col items-center ${className}`}>
            {/* Gauge */}
            <div className="relative" style={{ width: config.width, height: config.width }}>
                <svg
                    className="transform -rotate-90"
                    width={config.width}
                    height={config.width}
                >
                    {/* Background circle */}
                    <circle
                        cx={config.width / 2}
                        cy={config.width / 2}
                        r={radius}
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth={config.stroke}
                    />

                    {/* Progress circle */}
                    <circle
                        cx={config.width / 2}
                        cy={config.width / 2}
                        r={radius}
                        fill="none"
                        stroke={colors.stroke}
                        strokeWidth={config.stroke}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>

                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`font-bold ${colors.text} ${config.fontSize}`}>
                        {Math.round(clampedScore)}
                    </span>
                    <span className={`text-gray-500 ${config.labelSize} -mt-1`}>/ 100</span>
                </div>
            </div>

            {/* Label */}
            {showLabel && (
                <p className={`mt-2 font-medium text-gray-700 ${config.labelSize}`}>
                    Surgical Likelihood
                </p>
            )}

            {/* Disclaimer */}
            {showDisclaimer && (
                <p className="mt-1 text-xs text-gray-400 text-center max-w-[200px]">
                    Educational estimate only
                </p>
            )}
        </div>
    );
}

export default SurgicalLikelihoodGauge;
