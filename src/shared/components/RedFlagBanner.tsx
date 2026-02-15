import { ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface RedFlagBannerProps {
    title?: string;
    children: ReactNode;
    className?: string;
}

export function RedFlagBanner({
    title = 'Important Alert',
    children,
    className = '',
}: RedFlagBannerProps) {
    return (
        <div className={`bg-red-50 border-l-4 border-red-500 rounded-r-lg p-4 ${className}`}>
            <div className="flex gap-3">
                <div className="flex-shrink-0">
                    <AlertTriangle className="text-red-600" size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-red-800">{title}</h4>
                    <div className="mt-1 text-sm text-red-700">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RedFlagBanner;
