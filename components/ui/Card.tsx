import React from 'react';

interface CardProps {
    children: React.ReactNode;
    elevated?: boolean;
    className?: string;
    onClick?: () => void;
}

export default function Card({ children, elevated = false, className = '', onClick }: CardProps) {
    const baseClass = elevated ? 'card card-elevated' : 'card';

    return (
        <div className={`${baseClass} ${className}`} onClick={onClick}>
            {children}
        </div>
    );
}
