import React from 'react';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';
import Card from '@/components/ui/Card';

interface AnalysisResultProps {
    data: {
        risk_level: string;
        confidence_score: number;
        reasoning: string;
        is_fallback?: boolean;
    };
}

export default function AnalysisResult({ data }: AnalysisResultProps) {
    if (!data) return null;

    const isHighRisk = data.risk_level === 'high' || data.risk_level === 'critical';
    const isFallback = data.is_fallback;

    return (
        <Card elevated className={`border-l-4 ${isHighRisk ? 'border-l-red-500' : 'border-l-green-500'}`}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        {isHighRisk ? <AlertTriangle className="text-red-500" /> : <CheckCircle className="text-green-500" />}
                        AI Analysis Result
                    </h3>
                    <p className="text-sm text-gray-400">
                        Confidence: {(data.confidence_score * 100).toFixed(1)}%
                    </p>
                </div>
                {isFallback && (
                    <div className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded border border-yellow-500/20 flex items-center gap-1">
                        <Info size={12} />
                        Fallback Mode
                    </div>
                )}
            </div>

            <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <p className="text-gray-300 leading-relaxed">
                    {data.reasoning}
                </p>
            </div>
        </Card>
    );
}
