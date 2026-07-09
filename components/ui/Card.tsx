import React from 'react';

interface CardProps {
    children: React.ReactNode;
    elevated?: boolean;
    className?: string;
    onClick?: () => void;
}

export default function Card({ children, elevated = false, className = '', onClick }: CardProps) {
    // All cards now use the glass panel style for consistency and premium feel
    const baseClass = 'glass-panel rounded-xl p-6 transition-all duration-300';

    return (
        <div className={`${baseClass} ${className}`} onClick={onClick}>
            {children}
        </div>
    );
}
