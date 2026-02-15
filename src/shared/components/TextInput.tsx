import type { InputHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label?: string;
    error?: string;
    hint?: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
    sm: 'py-1.5 text-sm',
    md: 'py-2 text-sm',
    lg: 'py-3 text-base',
};

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
    (
        {
            label,
            error,
            hint,
            leftIcon,
            rightIcon,
            size = 'md',
            className = '',
            type = 'text',
            disabled,
            ...props
        },
        ref
    ) => {
        const hasError = !!error;

        return (
            <div className={`w-full ${className}`}>
                {label && (
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {label}
                    </label>
                )}

                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            {leftIcon}
                        </div>
                    )}

                    <input
                        ref={ref}
                        type={type}
                        disabled={disabled}
                        className={`
                            w-full rounded-lg border bg-white
                            ${sizeStyles[size]}
                            ${leftIcon ? 'pl-10' : 'pl-3'}
                            ${rightIcon ? 'pr-10' : 'pr-3'}
                            ${hasError
                                ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:border-teal-500 focus:ring-teal-500'
                            }
                            focus:outline-none focus:ring-2 focus:ring-opacity-20
                            transition-colors duration-200
                            placeholder:text-gray-400
                            disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
                        `}
                        {...props}
                    />

                    {rightIcon && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                            {rightIcon}
                        </div>
                    )}
                </div>

                {(error || hint) && (
                    <p className={`mt-1.5 text-sm ${hasError ? 'text-red-600' : 'text-gray-500'}`}>
                        {error || hint}
                    </p>
                )}
            </div>
        );
    }
);

TextInput.displayName = 'TextInput';

export default TextInput;
