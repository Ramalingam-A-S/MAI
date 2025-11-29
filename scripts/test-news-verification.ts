import { verifyNews, NewsArticle } from '../lib/external/news_verifier';

const mockArticles: NewsArticle[] = [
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
if (reuters?.trustLevel === 'high') {
    console.log('\nPASS: Reuters identified as High Trust.');
} else {
    console.error('\nFAIL: Reuters should be High Trust.');
}

const conspiracy = results.find(r => r.article.url.includes('conspiracy'));
if (conspiracy?.trustLevel === 'low') {
    console.log('PASS: Conspiracy site identified as Low Trust.');
} else {
    console.error('FAIL: Conspiracy site should be Low Trust.');
}
