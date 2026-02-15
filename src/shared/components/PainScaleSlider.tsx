import { useState, useEffect } from 'react';

interface PainScaleSliderProps {
    value?: number;
    onChange?: (value: number) => void;
    disabled?: boolean;
    className?: string;
}

export function PainScaleSlider({
    value: controlledValue,
    onChange,
    disabled = false,
    className = '',
}: PainScaleSliderProps) {
    const [internalValue, setInternalValue] = useState(controlledValue ?? 0);
    const value = controlledValue !== undefined ? controlledValue : internalValue;

    useEffect(() => {
        if (controlledValue !== undefined) {
            setInternalValue(controlledValue);
        }
    }, [controlledValue]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = parseInt(e.target.value, 10);
        if (controlledValue === undefined) {
            setInternalValue(newValue);
        }
        onChange?.(newValue);
    };

    // Get color based on pain level
    const getColor = (val: number) => {
        if (val <= 2) return 'text-green-600';
        if (val <= 4) return 'text-lime-500';
        if (val <= 6) return 'text-yellow-500';
        if (val <= 8) return 'text-orange-500';
        return 'text-red-600';
    };

    // Get gradient position for thumb
    const gradientPercent = (value / 10) * 100;

    return (
        <div className={`space-y-3 ${className}`}>
            {/* Value Display */}
            <div className="flex items-center justify-center gap-3">
                <span className="text-2xl">😊</span>
                <span className={`text-5xl font-bold ${getColor(value)}`}>
                    {value}
                </span>
                <span className="text-2xl">😫</span>
            </div>

            {/* Slider */}
            <div className="relative">
                <input
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={value}
                    onChange={handleChange}
                    disabled={disabled}
                    className="w-full h-3 rounded-full appearance-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                    style={{
                        background: `linear-gradient(to right, 
              #22c55e 0%, 
              #84cc16 25%, 
              #eab308 50%, 
              #f97316 75%, 
              #dc2626 100%
            )`,
                    }}
                />

                {/* Scale numbers */}
                <div className="flex justify-between mt-2 px-1">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <span
                            key={num}
                            className={`text-xs ${value === num ? 'font-bold text-gray-800' : 'text-gray-400'}`}
                        >
                            {num}
                        </span>
                    ))}
                </div>
            </div>

            {/* Labels */}
            <div className="flex justify-between text-sm">
                <span className="text-green-600 font-medium">No Pain</span>
                <span className="text-red-600 font-medium">Worst Imaginable Pain</span>
            </div>

            {/* Style for range input thumb */}
            <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          background: white;
          border: 3px solid #0d9488;
          border-radius: 50%;
          cursor: grab;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
          transition: transform 0.15s ease;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        input[type="range"]::-webkit-slider-thumb:active {
          cursor: grabbing;
          transform: scale(1.15);
        }
        input[type="range"]::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: white;
          border: 3px solid #0d9488;
          border-radius: 50%;
          cursor: grab;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
        input[type="range"]:disabled::-webkit-slider-thumb {
          cursor: not-allowed;
        }
      `}</style>
        </div>
    );
}

export default PainScaleSlider;
