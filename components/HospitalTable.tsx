import React from 'react';

interface HospitalData {
    name: string;
    freeBeds: number;
    totalBeds: number;
    oxygenStatus: number;
    distance: number;
    riskLevel: 'low' | 'medium' | 'high';
}

interface HospitalTableProps {
    hospitals: HospitalData[];
}

export default function HospitalTable({ hospitals }: HospitalTableProps) {
    const getRiskBadge = (level: string) => {
        switch (level) {
            case 'low': return <span className="badge badge-success">Low Risk</span>;
            case 'medium': return <span className="badge badge-warning">Medium Risk</span>;
            case 'high': return <span className="badge badge-danger">High Risk</span>;
        }
    };

    const getCapacityPercentage = (free: number, total: number) => {
        return Math.round((free / total) * 100);
    };

    return (
        <div style={{ overflow: 'auto' }}>
            <table
                style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    fontSize: '1rem',
                }}
            >
                <thead>
                    <tr
                        style={{
                            background: 'var(--bg-elevated)',
                            borderBottom: '2px solid var(--border-default)',
                        }}
                    >
                        <th style={{ padding: 'var(--space-4)', textAlign: 'left', fontWeight: 700 }}>
                            Hospital Name
                        </th>
                        <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                            Free Beds
                        </th>
                        <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                            Capacity
                        </th>
                        <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                            Oxygen
                        </th>
                        <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                            Distance
                        </th>
                        <th style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 700 }}>
                            Risk Level
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {hospitals.map((hospital, index) => (
                        <tr
                            key={index}
                            style={{
                                borderBottom: '1px solid var(--border-subtle)',
                                transition: 'background var(--transition-fast)',
                            }}
                            className="table-row"
                        >
                            <td style={{ padding: 'var(--space-4)', fontWeight: 600 }}>
                                {hospital.name}
                            </td>
                            <td style={{ padding: 'var(--space-4)', textAlign: 'center' }}>
                                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-400)' }}>
                                    {hospital.freeBeds}
                                </span>
                                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
                                    {' '}/ {hospital.totalBeds}
                                </span>
                            </td>
                            <td style={{ padding: 'var(--space-4)', textAlign: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', justifyContent: 'center' }}>
                                    <div
                                        style={{
                                            flex: 1,
                                            maxWidth: '100px',
                                            height: '8px',
                                            background: 'var(--bg-tertiary)',
                                            borderRadius: 'var(--radius-full)',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: `${getCapacityPercentage(hospital.freeBeds, hospital.totalBeds)}%`,
                                                height: '100%',
                                                background: getCapacityPercentage(hospital.freeBeds, hospital.totalBeds) > 50
                                                    ? 'var(--success-500)'
                                                    : getCapacityPercentage(hospital.freeBeds, hospital.totalBeds) > 25
                                                        ? 'var(--warning-500)'
                                                        : 'var(--danger-500)',
                                                borderRadius: 'var(--radius-full)',
                                            }}
                                        />
                                    </div>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                                        {getCapacityPercentage(hospital.freeBeds, hospital.totalBeds)}%
                                    </span>
                                </div>
                            </td>
                            <td style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 600 }}>
                                {hospital.oxygenStatus} cylinders
                            </td>
                            <td style={{ padding: 'var(--space-4)', textAlign: 'center', fontWeight: 600 }}>
                                {hospital.distance} km
                            </td>
                            <td style={{ padding: 'var(--space-4)', textAlign: 'center' }}>
                                {getRiskBadge(hospital.riskLevel)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <style jsx>{`
        .table-row:hover {
          background: var(--bg-tertiary);
        }
      `}</style>
        </div>
    );
}
