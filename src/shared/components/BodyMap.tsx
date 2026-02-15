interface BodyRegion {
    id: string;
    label: string;
}

interface BodyMapProps {
    painRegions?: string[];
    numbnessRegions?: string[];
    tinglingRegions?: string[];
    weaknessRegions?: string[];
    onRegionClick?: (regionId: string) => void;
    selectedRegion?: string;
    interactive?: boolean;
    className?: string;
}

// Pre-defined body regions
const regions: BodyRegion[] = [
    { id: 'neck', label: 'Neck' },
    { id: 'upper-back', label: 'Upper Back' },
    { id: 'mid-back', label: 'Mid Back' },
    { id: 'lower-back', label: 'Lower Back' },
    { id: 'left-shoulder', label: 'Left Shoulder' },
    { id: 'right-shoulder', label: 'Right Shoulder' },
    { id: 'left-arm', label: 'Left Arm' },
    { id: 'right-arm', label: 'Right Arm' },
    { id: 'left-hand', label: 'Left Hand' },
    { id: 'right-hand', label: 'Right Hand' },
    { id: 'left-hip', label: 'Left Hip' },
    { id: 'right-hip', label: 'Right Hip' },
    { id: 'left-thigh', label: 'Left Thigh' },
    { id: 'right-thigh', label: 'Right Thigh' },
    { id: 'left-knee', label: 'Left Knee' },
    { id: 'right-knee', label: 'Right Knee' },
    { id: 'left-calf', label: 'Left Calf' },
    { id: 'right-calf', label: 'Right Calf' },
    { id: 'left-foot', label: 'Left Foot' },
    { id: 'right-foot', label: 'Right Foot' },
];

export function BodyMap({
    painRegions = [],
    numbnessRegions = [],
    tinglingRegions = [],
    weaknessRegions = [],
    onRegionClick,
    selectedRegion,
    interactive = true,
    className = '',
}: BodyMapProps) {
    const getRegionColor = (regionId: string) => {
        if (painRegions.includes(regionId)) return '#ef4444'; // red
        if (numbnessRegions.includes(regionId)) return '#3b82f6'; // blue
        if (tinglingRegions.includes(regionId)) return '#eab308'; // yellow
        if (weaknessRegions.includes(regionId)) return '#a855f7'; // purple
        return '#e5e7eb'; // gray-200
    };

    const getRegionOpacity = (regionId: string) => {
        if (selectedRegion === regionId) return 1;
        if (painRegions.includes(regionId) ||
            numbnessRegions.includes(regionId) ||
            tinglingRegions.includes(regionId) ||
            weaknessRegions.includes(regionId)) {
            return 0.7;
        }
        return 0.3;
    };

    // Simplified SVG body outline regions for anterior view
    const anteriorPaths: Record<string, string> = {
        'neck': 'M58,15 L62,15 L64,28 L56,28 Z',
        'left-shoulder': 'M46,28 L56,28 L54,38 L44,36 Z',
        'right-shoulder': 'M64,28 L74,28 L76,36 L66,38 Z',
        'upper-back': 'M54,28 L66,28 L66,45 L54,45 Z',
        'mid-back': 'M54,45 L66,45 L66,60 L54,60 Z',
        'lower-back': 'M52,60 L68,60 L70,78 L50,78 Z',
        'left-arm': 'M40,38 L46,36 L44,65 L38,65 Z',
        'right-arm': 'M74,36 L80,38 L82,65 L76,65 Z',
        'left-hand': 'M36,65 L44,65 L44,78 L36,78 Z',
        'right-hand': 'M76,65 L84,65 L84,78 L76,78 Z',
        'left-hip': 'M48,78 L56,78 L54,90 L46,88 Z',
        'right-hip': 'M64,78 L72,78 L74,88 L66,90 Z',
        'left-thigh': 'M46,90 L56,92 L54,120 L44,118 Z',
        'right-thigh': 'M64,92 L74,90 L76,118 L66,120 Z',
        'left-knee': 'M44,118 L54,120 L54,132 L44,130 Z',
        'right-knee': 'M66,120 L76,118 L76,130 L66,132 Z',
        'left-calf': 'M44,132 L54,134 L52,158 L44,156 Z',
        'right-calf': 'M66,134 L76,132 L76,156 L68,158 Z',
        'left-foot': 'M42,158 L52,160 L52,172 L40,172 Z',
        'right-foot': 'M68,160 L78,158 L80,172 L68,172 Z',
    };

    // Posterior view - mirror of anterior
    const posteriorPaths: Record<string, string> = {
        'neck': 'M178,15 L182,15 L184,28 L176,28 Z',
        'left-shoulder': 'M184,28 L194,28 L196,36 L186,38 Z',
        'right-shoulder': 'M166,28 L176,28 L174,38 L164,36 Z',
        'upper-back': 'M174,28 L186,28 L186,45 L174,45 Z',
        'mid-back': 'M174,45 L186,45 L186,60 L174,60 Z',
        'lower-back': 'M172,60 L188,60 L190,78 L170,78 Z',
        'left-arm': 'M194,36 L200,38 L202,65 L196,65 Z',
        'right-arm': 'M160,38 L166,36 L164,65 L158,65 Z',
        'left-hand': 'M196,65 L204,65 L204,78 L196,78 Z',
        'right-hand': 'M156,65 L164,65 L164,78 L156,78 Z',
        'left-hip': 'M184,78 L192,78 L194,88 L186,90 Z',
        'right-hip': 'M168,78 L176,78 L174,90 L166,88 Z',
        'left-thigh': 'M184,92 L194,90 L196,118 L186,120 Z',
        'right-thigh': 'M166,90 L176,92 L174,120 L164,118 Z',
        'left-knee': 'M186,120 L196,118 L196,130 L186,132 Z',
        'right-knee': 'M164,118 L174,120 L174,132 L164,130 Z',
        'left-calf': 'M186,134 L196,132 L196,156 L188,158 Z',
        'right-calf': 'M164,132 L174,134 L172,158 L164,156 Z',
        'left-foot': 'M188,160 L198,158 L200,172 L188,172 Z',
        'right-foot': 'M160,158 L172,160 L172,172 L160,172 Z',
    };

    return (
        <div className={`space-y-4 ${className}`}>
            <div className="flex justify-center gap-8">
                {/* Anterior View */}
                <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2 font-medium">FRONT</p>
                    <svg
                        viewBox="0 0 120 185"
                        className="w-28 h-auto"
                    >
                        {/* Head */}
                        <ellipse cx="60" cy="10" rx="10" ry="10" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" />

                        {/* Body regions */}
                        {Object.entries(anteriorPaths).map(([id, path]) => (
                            <path
                                key={`anterior-${id}`}
                                d={path}
                                fill={getRegionColor(id)}
                                opacity={getRegionOpacity(id)}
                                stroke={selectedRegion === id ? '#0d9488' : '#9ca3af'}
                                strokeWidth={selectedRegion === id ? 2 : 0.5}
                                className={interactive ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}
                                onClick={() => interactive && onRegionClick?.(id)}
                            />
                        ))}
                    </svg>
                </div>

                {/* Posterior View */}
                <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2 font-medium">BACK</p>
                    <svg
                        viewBox="140 0 120 185"
                        className="w-28 h-auto"
                    >
                        {/* Head */}
                        <ellipse cx="180" cy="10" rx="10" ry="10" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" />

                        {/* Body regions */}
                        {Object.entries(posteriorPaths).map(([id, path]) => (
                            <path
                                key={`posterior-${id}`}
                                d={path}
                                fill={getRegionColor(id)}
                                opacity={getRegionOpacity(id)}
                                stroke={selectedRegion === id ? '#0d9488' : '#9ca3af'}
                                strokeWidth={selectedRegion === id ? 2 : 0.5}
                                className={interactive ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}
                                onClick={() => interactive && onRegionClick?.(id)}
                            />
                        ))}
                    </svg>
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-red-500" />
                    <span className="text-gray-600">Pain</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-blue-500" />
                    <span className="text-gray-600">Numbness</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-yellow-500" />
                    <span className="text-gray-600">Tingling</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-purple-500" />
                    <span className="text-gray-600">Weakness</span>
                </div>
            </div>
        </div>
    );
}

export default BodyMap;
