import React from 'react';

interface IconProps {
    size?: number;
    className?: string;
    isActive?: boolean;
}

export function MapIcon({ size = 24, className = '', isActive = false }: IconProps) {
    const color = isActive ? '#60A5FA' : 'currentColor';

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ filter: isActive ? 'drop-shadow(0 0 8px rgba(96, 165, 250, 0.6))' : 'none' }}
        >
            <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5" strokeOpacity="0.5" />
            <path d="M12 2a15 15 0 0 0 0 20" stroke={color} strokeWidth="1.5" strokeOpacity="0.5" />
            <path d="M2 12h20" stroke={color} strokeWidth="1.5" strokeOpacity="0.5" />

            {/* Holographic Pin */}
            <path
                d="M12 7c-1.657 0-3 1.343-3 3 0 2.5 3 6 3 6s3-3.5 3-6c0-1.657-1.343-3-3-3z"
                fill={isActive ? '#3B82F6' : 'none'}
                stroke={color}
                strokeWidth="1.5"
            />
            <circle cx="12" cy="10" r="1" fill={isActive ? '#fff' : color} />
        </svg>
    );
}

export function ResourceIcon({ size = 24, className = '', isActive = false }: IconProps) {
    const color = isActive ? '#60A5FA' : 'currentColor';

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ filter: isActive ? 'drop-shadow(0 0 8px rgba(96, 165, 250, 0.6))' : 'none' }}
        >
            {/* 3D Stack/Cube Effect */}
            <path d="M12 2L2 7l10 5 10-5-10-5z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />

            {/* Data Points */}
            <circle cx="12" cy="7" r="1" fill={isActive ? '#fff' : 'none'} fillOpacity="0.5" />
        </svg>
    );
}
