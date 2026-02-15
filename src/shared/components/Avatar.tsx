interface AvatarProps {
    name: string;
    src?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    status?: 'online' | 'away' | 'busy' | 'offline';
    className?: string;
}

const sizeStyles: Record<string, { container: string; text: string; status: string }> = {
    sm: { container: 'w-8 h-8', text: 'text-xs', status: 'w-2 h-2 border' },
    md: { container: 'w-10 h-10', text: 'text-sm', status: 'w-2.5 h-2.5 border-2' },
    lg: { container: 'w-12 h-12', text: 'text-base', status: 'w-3 h-3 border-2' },
    xl: { container: 'w-16 h-16', text: 'text-xl', status: 'w-4 h-4 border-2' },
};

const statusColors: Record<string, string> = {
    online: 'bg-green-500',
    away: 'bg-amber-500',
    busy: 'bg-red-500',
    offline: 'bg-gray-400',
};

// Generate a consistent color based on name
function getColorFromName(name: string): string {
    const colors = [
        'from-blue-500 to-blue-600',
        'from-teal-500 to-teal-600',
        'from-purple-500 to-purple-600',
        'from-pink-500 to-pink-600',
        'from-amber-500 to-amber-600',
        'from-emerald-500 to-emerald-600',
        'from-indigo-500 to-indigo-600',
        'from-rose-500 to-rose-600',
    ];

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
}

function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) {
        return parts[0].charAt(0).toUpperCase();
    }
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function Avatar({
    name,
    src,
    size = 'md',
    status,
    className = '',
}: AvatarProps) {
    const styles = sizeStyles[size];
    const initials = getInitials(name);
    const bgColor = getColorFromName(name);

    return (
        <div className={`relative inline-flex ${className}`}>
            {src ? (
                <img
                    src={src}
                    alt={name}
                    className={`${styles.container} rounded-full object-cover`}
                />
            ) : (
                <div
                    className={`
            ${styles.container}
            bg-gradient-to-br ${bgColor}
            rounded-full flex items-center justify-center text-white font-semibold
            ${styles.text}
          `}
                >
                    {initials}
                </div>
            )}

            {status && (
                <span
                    className={`
            absolute bottom-0 right-0
            ${styles.status}
            ${statusColors[status]}
            rounded-full border-white
          `}
                />
            )}
        </div>
    );
}

export default Avatar;
