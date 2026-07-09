import React from 'react';

export default function Logo({ className = '', size = 40 }: { className?: string; size?: number }) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className="relative" style={{ width: size, height: size }}>
                <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full"
                    style={{ animation: 'pulse-glow 3s infinite ease-in-out' }}
                >
                    {/* Central Core */}
                    <circle cx="50" cy="50" r="15" fill="url(#grad1)" />

                    {/* Medical Cross Arms */}
                    <rect x="42" y="10" width="16" height="80" rx="4" fill="url(#grad2)" opacity="0.8" />
                    <rect x="10" y="42" width="80" height="16" rx="4" fill="url(#grad2)" opacity="0.8" />

                    {/* Neural Nodes */}
                    <circle cx="50" cy="10" r="6" fill="#60A5FA" />
                    <circle cx="50" cy="90" r="6" fill="#60A5FA" />
                    <circle cx="10" cy="50" r="6" fill="#60A5FA" />
                    <circle cx="90" cy="50" r="6" fill="#60A5FA" />

                    {/* Connections */}
                    <path d="M50 25 L50 16" stroke="#3B82F6" strokeWidth="2" />
                    <path d="M50 75 L50 84" stroke="#3B82F6" strokeWidth="2" />
                    <path d="M25 50 L16 50" stroke="#3B82F6" strokeWidth="2" />
                    <path d="M75 50 L84 50" stroke="#3B82F6" strokeWidth="2" />

                    {/* Gradients */}
                    <defs>
                        <radialGradient id="grad1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 50) rotate(90) scale(20)">
                            <stop stopColor="#60A5FA" />
                            <stop offset="1" stopColor="#2563EB" />
                        </radialGradient>
                        <linearGradient id="grad2" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#3B82F6" />
                            <stop offset="1" stopColor="#1D4ED8" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
            <div className="flex flex-col">
                <h1
                    style={{
                        fontSize: '1.5rem',
                        fontFamily: 'var(--font-display)',
                        background: 'linear-gradient(135deg, #fff, var(--primary-400))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        letterSpacing: '-0.02em',
                        lineHeight: 1,
                        margin: 0
                    }}
                >
                    MedCentric
                </h1>
                <span className="text-xs text-blue-400 font-bold tracking-widest uppercase">AI Systems</span>
            </div>
        </div>
    );
}
