'use client';

import React, { useEffect, useState } from 'react';
import { fetchNews, verifyNews, VerificationResult } from '@/lib/external/news_verifier';
import { Shield, ShieldAlert, ShieldCheck, ExternalLink, Filter, MapPin } from 'lucide-react';
import Card from '@/components/ui/Card';

import { MapIcon } from '../ui/CustomIcons';

export default function NewsFeed({ onViewOnMap }: { onViewOnMap?: (article: any) => void }) {
    const [news, setNews] = useState<VerificationResult[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showLowTrust, setShowLowTrust] = useState(false);

    useEffect(() => {
        async function loadNews() {
            try {
                const articles = await fetchNews();
                const verified = verifyNews(articles);
                setNews(verified);
            } catch (error) {
                console.error("Failed to fetch news", error);
            } finally {
                setIsLoading(false);
            }
        }
        loadNews();
    }, []);

    const filteredNews = showLowTrust ? news : news.filter(item => item.trustLevel !== 'low');

    if (isLoading) {
        return (
            <Card className="h-full min-h-[300px] flex items-center justify-center">
                <div className="text-gray-400 animate-pulse">Scanning News Sources...</div>
            </Card>
        );
    }

    return (
        <Card className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                    <ShieldCheck size={20} className="text-blue-400" />
                    Verified News Feed
                </h3>
                <button
                    onClick={() => setShowLowTrust(!showLowTrust)}
                    className={`p-1.5 rounded transition-colors ${showLowTrust ? 'bg-blue-500/20 text-blue-400' : 'text-gray-500 hover:text-gray-300'}`}
                    title="Toggle Low Trust Sources"
                >
                    <Filter size={16} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {filteredNews.map((item) => (
                    <div
                        key={item.article.id}
                        className={`p-3 rounded-lg border ${item.trustLevel === 'high' ? 'bg-green-900/10 border-green-500/30' :
                            item.trustLevel === 'medium' ? 'bg-yellow-900/10 border-yellow-500/30' :
                                'bg-red-900/10 border-red-500/30'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-1">
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${item.trustLevel === 'high' ? 'bg-green-500/20 text-green-400' :
                                item.trustLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                    'bg-red-500/20 text-red-400'
                                }`}>
                                {item.trustLevel} Trust ({item.score}%)
                            </span>
                            <span className="text-xs text-gray-500">{new Date(item.article.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>

                        <h4 className="text-sm font-medium text-gray-200 mb-1 leading-snug">
                            {item.article.title}
                        </h4>

                        <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                                {item.article.source}
                                {item.flags.includes('Trusted Source') && <ShieldCheck size={12} className="text-green-500" />}
                            </span>
                            <div className="flex gap-2">
                                {onViewOnMap && (
                                    <button
                                        onClick={() => onViewOnMap(item.article)}
                                        className="btn-glass-icon p-2 group"
                                        title="View on Map"
                                    >
                                        <MapIcon size={18} className="text-blue-400 group-hover:text-white" />
                                    </button>
                                )}
                                <a
                                    href={item.article.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-500 hover:text-blue-400 transition-colors"
                                >
                                    <ExternalLink size={14} />
                                </a>
                            </div>
                        </div>

                        {item.flags.length > 0 && (
                            <div className="mt-2 pt-2 border-t border-gray-700/50 flex flex-wrap gap-1">
                                {item.flags.map((flag, idx) => (
                                    <span key={idx} className="text-[10px] px-1 rounded bg-gray-800 text-gray-400">
                                        {flag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                ))}

                {filteredNews.length === 0 && (
                    <div className="text-center text-gray-500 py-8 text-sm">
                        No news items to display.
                    </div>
                )}
            </div>
        </Card>
    );
}
