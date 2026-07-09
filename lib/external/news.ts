export interface NewsArticle {
    title: string;
    source: string;
    url: string;
    publishedAt: string;
    summary?: string;
}

export async function fetchHealthNews(query: string = 'hospital emergency'): Promise<NewsArticle[]> {
    try {
        const response = await fetch('/api/news');
        if (!response.ok) {
            throw new Error('Failed to fetch news');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching news:', error);
        // Fallback to empty array or cached data if needed
        return [];
    }
}
