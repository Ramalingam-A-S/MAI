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

// Mock Fetch Function
export async function fetchNews(): Promise<NewsArticle[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return [
        {
            id: '1',
            title: 'Major Fire Reported at City Center Mall',
            source: 'ANI',
            url: 'https://ani.in/news/fire-city-center',
            publishedAt: new Date().toISOString(),
            summary: 'Firefighters are battling a large blaze...'
        },
        {
            id: '2',
            title: 'Fire breaks out at downtown shopping complex',
            source: 'Times of India',
            url: 'https://timesofindia.indiatimes.com/city/fire',
            publishedAt: new Date().toISOString(),
            summary: 'A massive fire has engulfed the City Center Mall...'
        },
        {
            id: '3',
            title: 'Unconfirmed reports of chemical leak in industrial zone',
            source: 'Social Media Watch',
            url: 'https://twitter.com/random/status/123',
            publishedAt: new Date().toISOString(),
            summary: 'Users are posting about a strange smell...'
        },
        {
            id: '4',
            title: 'Alien spaceship landed in park!',
            source: 'Viral News',
            url: 'https://clickbait.com/aliens',
            publishedAt: new Date().toISOString(),
            summary: 'Shocking footage of UFO...'
        },
        {
            id: '5',
            title: 'Hospital beds running low across the state',
            source: 'Reuters',
            url: 'https://reuters.com/health/beds',
            publishedAt: new Date().toISOString(),
            summary: 'Health officials warn of capacity issues...'
        }
    ];
}
