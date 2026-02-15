import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatsCardProps {
    value: string | number;
    label: string;
    trend?: {
        direction: 'up' | 'down' | 'neutral';
        value: string;
    };
    icon?: React.ReactNode;
    className?: string;
}

export function StatsCard({
    value,
    label,
    trend,
    icon,
    className = '',
}: StatsCardProps) {
    const getTrendColor = () => {
        if (!trend) return '';
        switch (trend.direction) {
            case 'up': return 'text-green-600';
            case 'down': return 'text-red-600';
            default: return 'text-gray-500';
        }
    };

    const TrendIcon = () => {
        if (!trend) return null;
        switch (trend.direction) {
            case 'up': return <TrendingUp size={14} />;
            case 'down': return <TrendingDown size={14} />;
            default: return <Minus size={14} />;
        }
    };

    return (
        <div className={`bg-white border border-gray-200 rounded-lg shadow-sm p-4 ${className}`}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm text-gray-500">{label}</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>

                    {trend && (
                        <div className={`mt-2 flex items-center gap-1 text-sm ${getTrendColor()}`}>
                            <TrendIcon />
                            <span className="font-medium">{trend.value}</span>
                        </div>
                    )}
                </div>

                {icon && (
                    <div className="p-2 bg-gray-100 rounded-lg text-gray-600">
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}

export default StatsCard;
