export interface NewsArticle {
    title: string;
    source: string;
    url: string;
    publishedAt: string;
    summary?: string;
}

export async function fetchHealthNews(query: string = 'hospital emergency'): Promise<NewsArticle[]> {
    // Placeholder for NewsAPI integration
    console.log(`Fetching news for query: ${query}`);

    // Mock response
    return [
        {
            title: 'Local Festival Draws Record Crowds',
            source: 'City News',
            url: 'https://example.com/news/1',
            publishedAt: new Date().toISOString(),
            summary: 'Authorities warn of traffic and potential accidents.',
        },
        {
            title: 'Air Quality Index Reaches Hazardous Levels',
            source: 'Weather Daily',
            url: 'https://example.com/news/2',
            publishedAt: new Date().toISOString(),
            summary: 'Respiratory cases expected to rise.',
        },
    ];
}
