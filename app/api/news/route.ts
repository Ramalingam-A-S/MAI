import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const response = await fetch('https://news.google.com/rss/search?q=hospital+emergency+India+when:1d&hl=en-IN&gl=IN&ceid=IN:en');
        const xmlText = await response.text();

        // Simple regex parsing for RSS items
        const items = [];
        const itemRegex = /<item>([\s\S]*?)<\/item>/g;
        let match;

        while ((match = itemRegex.exec(xmlText)) !== null) {
            const itemContent = match[1];

            const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/);
            const linkMatch = itemContent.match(/<link>([\s\S]*?)<\/link>/);
            const pubDateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
            const sourceMatch = itemContent.match(/<source url=".*?">([\s\S]*?)<\/source>/);

            // Clean up title (Google News often includes source at the end like " - Source Name")
            let title = titleMatch ? titleMatch[1] : 'No Title';
            const source = sourceMatch ? sourceMatch[1] : 'Google News';

            // Remove source from title if present
            const sourceSuffix = ` - ${source}`;
            if (title.endsWith(sourceSuffix)) {
                title = title.substring(0, title.length - sourceSuffix.length);
            }

            items.push({
                title: title.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
                source: source,
                url: linkMatch ? linkMatch[1] : '#',
                publishedAt: pubDateMatch ? new Date(pubDateMatch[1]).toISOString() : new Date().toISOString(),
                summary: 'Latest update from ' + source
            });

            if (items.length >= 10) break; // Limit to 10 items
        }

        if (items.length === 0) {
            console.warn('No news items found in RSS feed. Using fallback data.');
            throw new Error('No items found');
        }

        return NextResponse.json(items);
    } catch (error) {
        console.error('Error fetching news:', error);

        // Fallback Mock Data
        const fallbackNews = [
            {
                title: 'Sterling Hospitals launches emergency response ambulance services',
                source: 'Times of India',
                url: '#',
                publishedAt: new Date().toISOString(),
                summary: 'Sterling Hospitals has announced a new fleet of advanced life support ambulances...'
            },
            {
                title: 'AIIMS Delhi announces new trauma care protocols',
                source: 'The Hindu',
                url: '#',
                publishedAt: new Date(Date.now() - 3600000).toISOString(),
                summary: 'New guidelines for handling mass casualty incidents have been released...'
            },
            {
                title: 'Mumbai hospitals report surge in monsoon-related ailments',
                source: 'Mumbai Mirror',
                url: '#',
                publishedAt: new Date(Date.now() - 7200000).toISOString(),
                summary: 'Doctors are advising caution as cases of dengue and malaria rise...'
            },
            {
                title: 'PMCH Patna gets upgrade for emergency ward',
                source: 'Hindustan Times',
                url: '#',
                publishedAt: new Date(Date.now() - 10800000).toISOString(),
                summary: 'The state government has sanctioned funds for modernizing the emergency department...'
            },
            {
                title: 'Apollo Chennai performs rare cardiac surgery',
                source: 'Medical News Today',
                url: '#',
                publishedAt: new Date(Date.now() - 14400000).toISOString(),
                summary: 'A team of surgeons successfully operated on a 45-year-old patient...'
            }
        ];

        return NextResponse.json(fallbackNews);
    }
}
