// Logic from news_verifier.ts (Manually transpiled for verification)
const TRUSTED_SOURCES = [
    'Reuters',
    'AP',
    'Associated Press',
    'BBC',
    'CNN',
    'NPR',
    'Local Health Authority',
    'City Government',
    'Official Emergency Channel'
];

const LOW_TRUST_DOMAINS = [
    'clickbait.com',
    'fakenews.org',
    'conspiracy-central.net'
];

function verifyNews(articles) {
    return articles.map(article => {
        const flags = [];
        let trustScore = 50; // Start neutral

        // Check Source Reputation
        if (TRUSTED_SOURCES.some(s => article.source.includes(s))) {
            trustScore += 40;
            flags.push('Trusted Source');
        } else if (LOW_TRUST_DOMAINS.some(d => article.url.includes(d))) {
            trustScore -= 40;
            flags.push('Low Trust Domain');
        } else {
            flags.push('Unknown Source');
        }

        // Check Corroboration
        const similarArticles = articles.filter(a =>
            a !== article &&
            hasSharedKeywords(article.title, a.title)
        );

        if (similarArticles.length > 0) {
            trustScore += 20;
            flags.push(`Corroborated by ${similarArticles.length} other sources`);
        } else {
            trustScore -= 10;
            flags.push('Uncorroborated');
        }

        // Determine Level
        let trustLevel = 'medium';
        if (trustScore >= 80) trustLevel = 'high';
        if (trustScore <= 30) trustLevel = 'low';

        return {
            article,
            trustLevel,
            flags,
            isAmbiguous: trustLevel === 'medium'
        };
    });
}

function hasSharedKeywords(title1, title2) {
    const stopWords = ['the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'is', 'are'];
    const words1 = title1.toLowerCase().split(/\s+/).filter(w => !stopWords.includes(w) && w.length > 3);
    const words2 = title2.toLowerCase().split(/\s+/).filter(w => !stopWords.includes(w) && w.length > 3);

    const intersection = words1.filter(w => words2.includes(w));
    return intersection.length >= 2; // At least 2 shared significant words
}

// Test Data
const mockArticles = [
    {
        title: 'New Virus Outbreak Confirmed',
        source: 'Reuters',
        url: 'https://reuters.com/article1',
        publishedAt: '2025-11-29T10:00:00Z'
    },
    {
        title: 'Virus Outbreak Spreading Rapidly',
        source: 'CNN',
        url: 'https://cnn.com/article2',
        publishedAt: '2025-11-29T10:05:00Z'
    },
    {
        title: 'Aliens Caused the Flu',
        source: 'Unknown Blog',
        url: 'https://conspiracy-central.net/aliens',
        publishedAt: '2025-11-29T12:00:00Z'
    },
    {
        title: 'Local Cat Stuck in Tree',
        source: 'My Neighbor',
        url: 'https://blog.com/cat',
        publishedAt: '2025-11-29T13:00:00Z'
    }
];

console.log('Testing News Verification Logic...');
const results = verifyNews(mockArticles);

results.forEach(r => {
    console.log(`\nTitle: ${r.article.title}`);
    console.log(`Source: ${r.article.source}`);
    console.log(`Trust Level: ${r.trustLevel.toUpperCase()}`);
    console.log(`Flags: ${r.flags.join(', ')}`);
});

// Assertions
const reuters = results.find(r => r.article.source === 'Reuters');
if (reuters && reuters.trustLevel === 'high') {
    console.log('\nPASS: Reuters identified as High Trust.');
} else {
    console.error('\nFAIL: Reuters should be High Trust.');
}

const conspiracy = results.find(r => r.article.url.includes('conspiracy'));
if (conspiracy && conspiracy.trustLevel === 'low') {
    console.log('PASS: Conspiracy site identified as Low Trust.');
} else {
    console.error('FAIL: Conspiracy site should be Low Trust.');
}
