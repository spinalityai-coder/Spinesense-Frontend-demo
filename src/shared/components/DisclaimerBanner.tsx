import { ReactNode } from 'react';
import { Info } from 'lucide-react';

interface DisclaimerBannerProps {
    children: ReactNode;
    className?: string;
}

export function DisclaimerBanner({
    children,
    className = '',
}: DisclaimerBannerProps) {
    return (
        <div className={`bg-amber-50 border-l-4 border-amber-400 rounded-r-lg p-4 ${className}`}>
            <div className="flex gap-3">
                <div className="flex-shrink-0">
                    <Info className="text-amber-600" size={20} />
                </div>
                <div className="text-sm text-amber-800">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default DisclaimerBanner;
