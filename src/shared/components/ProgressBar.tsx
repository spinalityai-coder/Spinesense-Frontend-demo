interface ProgressBarProps {
    value: number; // 0-100
    color?: 'teal' | 'blue' | 'green' | 'red' | 'amber' | 'gray';
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const colorStyles: Record<string, string> = {
    teal: 'bg-teal-500',
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    amber: 'bg-amber-500',
    gray: 'bg-gray-500',
};

const sizeStyles: Record<string, string> = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
};

export function ProgressBar({
    value,
    color = 'teal',
    showLabel = false,
    size = 'md',
    className = '',
}: ProgressBarProps) {
    const clampedValue = Math.max(0, Math.min(100, value));

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className={`flex-1 bg-gray-200 rounded-full overflow-hidden ${sizeStyles[size]}`}>
                <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${colorStyles[color]}`}
                    style={{ width: `${clampedValue}%` }}
                />
            </div>
            {showLabel && (
                <span className="text-sm font-medium text-gray-700 min-w-[3rem] text-right">
                    {Math.round(clampedValue)}%
                </span>
            )}
        </div>
    );
}

export default ProgressBar;
