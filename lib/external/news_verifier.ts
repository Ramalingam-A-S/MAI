export interface NewsArticle {
    id: string;
    title: string;
    source: string;
    url: string;
    publishedAt: string;
    summary?: string;
}

export interface VerificationResult {
    article: NewsArticle;
    trustLevel: 'high' | 'medium' | 'low';
    score: number;
    flags: string[];
    isAmbiguous: boolean;
}

const TRUSTED_SOURCES = [
    'Reuters',
    'AP',
    'Associated Press',
    'BBC',
    'CNN',
    'NPR',
    'ANI',
    'Times of India',
    'Hindustan Times',
    'The Hindu',
    'Local Health Authority',
    'City Government',
    'Official Emergency Channel'
];

const LOW_TRUST_DOMAINS = [
    'clickbait.com',
    'fakenews.org',
    'conspiracy-central.net',
    'viral-rumors.xyz'
];

const DOWNGRADE_KEYWORDS = [
    'unconfirmed',
    'alleged',
    'rumor',
    'reportedly',
    'viral',
    'sources say'
];

export function verifyNews(articles: NewsArticle[]): VerificationResult[] {
    return articles.map(article => {
        const flags: string[] = [];
        let trustScore = 50; // Start neutral

        // 1. Check Source Reputation
        if (TRUSTED_SOURCES.some(s => article.source.includes(s))) {
            trustScore += 40;
            flags.push('Trusted Source');
        } else if (LOW_TRUST_DOMAINS.some(d => article.url.includes(d))) {
            trustScore -= 40;
            flags.push('Low Trust Domain');
        } else {
            flags.push('Unknown Source');
        }

        // 2. Content Analysis (Keywords)
        const titleLower = article.title.toLowerCase();
        if (DOWNGRADE_KEYWORDS.some(k => titleLower.includes(k))) {
            trustScore -= 20;
            flags.push('Contains uncertainty keywords');
        }

        // 3. Check Corroboration
        const similarArticles = articles.filter(a =>
            a.id !== article.id &&
            hasSharedKeywords(article.title, a.title)
        );

        if (similarArticles.length > 0) {
            trustScore += 20;
            flags.push(`Corroborated by ${similarArticles.length} other sources`);
        } else {
            // Only penalize uncorroborated if it's NOT a trusted source
            if (!TRUSTED_SOURCES.some(s => article.source.includes(s))) {
                trustScore -= 10;
                flags.push('Uncorroborated');
            }
        }

        // 4. Determine Level
        let trustLevel: 'high' | 'medium' | 'low' = 'medium';
        if (trustScore >= 80) trustLevel = 'high';
        if (trustScore <= 40) trustLevel = 'low';

        return {
            article,
            trustLevel,
            score: trustScore,
            flags,
            isAmbiguous: trustLevel === 'medium'
        };
    }).sort((a, b) => b.score - a.score);
}

function hasSharedKeywords(title1: string, title2: string): boolean {
    const stopWords = ['the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'is', 'are', 'with', 'by'];
    const words1 = title1.toLowerCase().split(/\s+/).filter(w => !stopWords.includes(w) && w.length > 3);
    const words2 = title2.toLowerCase().split(/\s+/).filter(w => !stopWords.includes(w) && w.length > 3);

    const intersection = words1.filter(w => words2.includes(w));
    return intersection.length >= 3; // Increased threshold for better accuracy
}

import { fetchHealthNews } from './news';

// Wrapper to adapt the real news fetcher to the verifier's expected format
export async function fetchNews(): Promise<NewsArticle[]> {
    const articles = await fetchHealthNews();

    return articles.map((article, index) => ({
        id: String(index + 1), // Generate a simple ID
        title: article.title,
        source: article.source,
        url: article.url,
        publishedAt: article.publishedAt,
        summary: article.summary
    }));
}
