import { ReactNode, MouseEvent } from 'react';

type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps {
    title?: string;
    subtitle?: string;
    headerActions?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
    onClick?: (e: MouseEvent<HTMLDivElement>) => void;
    padding?: CardPadding;
    className?: string;
}

const paddingStyles: Record<CardPadding, string> = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
};

export function Card({
    title,
    subtitle,
    headerActions,
    footer,
    children,
    onClick,
    padding = 'md',
    className = '',
}: CardProps) {
    const hasHeader = title || subtitle || headerActions;
    const isClickable = !!onClick;

    return (
        <div
            onClick={onClick}
            className={`
        bg-white border border-gray-200 rounded-lg shadow-sm
        ${isClickable ? 'cursor-pointer hover:shadow-md hover:border-gray-300 transition-all' : ''}
        ${className}
      `}
        >
            {hasHeader && (
                <div className="flex items-start justify-between gap-4 px-4 pt-4 pb-0">
                    <div className="flex-1 min-w-0">
                        {title && (
                            <h3 className="font-semibold text-gray-900 truncate">{title}</h3>
                        )}
                        {subtitle && (
                            <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
                        )}
                    </div>
                    {headerActions && (
                        <div className="flex-shrink-0">{headerActions}</div>
                    )}
                </div>
            )}

            <div className={paddingStyles[padding]}>
                {children}
            </div>

            {footer && (
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 rounded-b-lg">
                    {footer}
                </div>
            )}
        </div>
    );
}

export default Card;
