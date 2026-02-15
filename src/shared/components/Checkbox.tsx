import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
    label?: string;
    description?: string;
    error?: string;
    size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
    sm: {
        box: 'w-4 h-4',
        icon: 12,
        label: 'text-sm',
        desc: 'text-xs',
    },
    md: {
        box: 'w-5 h-5',
        icon: 14,
        label: 'text-sm',
        desc: 'text-sm',
    },
    lg: {
        box: 'w-6 h-6',
        icon: 16,
        label: 'text-base',
        desc: 'text-sm',
    },
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    (
        {
            label,
            description,
            error,
            size = 'md',
            className = '',
            checked,
            disabled,
            ...props
        },
        ref
    ) => {
        const styles = sizeStyles[size];
        const hasError = !!error;

        return (
            <div className={className}>
                <label
                    className={`
                        relative flex items-start gap-3 cursor-pointer
                        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                >
                    <div className="relative flex-shrink-0 mt-0.5">
                        <input
                            ref={ref}
                            type="checkbox"
                            checked={checked}
                            disabled={disabled}
                            className="sr-only peer"
                            {...props}
                        />
                        <div
                            className={`
                                ${styles.box} rounded border-2 transition-all duration-200
                                flex items-center justify-center
                                ${checked
                                    ? 'bg-teal-600 border-teal-600'
                                    : hasError
                                        ? 'border-red-300 bg-white'
                                        : 'border-gray-300 bg-white'
                                }
                                ${!disabled && !checked ? 'hover:border-teal-400' : ''}
                                peer-focus:ring-2 peer-focus:ring-teal-500 peer-focus:ring-opacity-20
                            `}
                        >
                            {checked && (
                                <Check
                                    size={styles.icon}
                                    className="text-white"
                                    strokeWidth={3}
                                />
                            )}
                        </div>
                    </div>

                    {(label || description) && (
                        <div className="flex-1 min-w-0">
                            {label && (
                                <span className={`block font-medium text-gray-900 ${styles.label}`}>
                                    {label}
                                </span>
                            )}
                            {description && (
                                <span className={`block text-gray-500 mt-0.5 ${styles.desc}`}>
                                    {description}
                                </span>
                            )}
                        </div>
                    )}
                </label>

                {error && (
                    <p className="mt-1.5 text-sm text-red-600">{error}</p>
                )}
            </div>
        );
    }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
