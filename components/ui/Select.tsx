import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: Array<{ value: string; label: string }>;
}

export default function Select({ label, error, options, className = '', id, ...props }: SelectProps) {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
        <div className="flex flex-col gap-2">
            {label && (
                <label htmlFor={selectId} className="label">
                    {label}
                </label>
            )}
            <select
                id={selectId}
                className={`input ${className}`}
                {...props}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <span className="text-danger" style={{ fontSize: '0.875rem' }}>
                    {error}
                </span>
            )}
        </div>
    );
}
