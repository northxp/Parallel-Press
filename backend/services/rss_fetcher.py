import feedparser
import httpx

# The 6 chosen English outlets
FEEDS = {
    "NDTV": "https://feeds.feedburner.com/ndtvnews-top-stories",
    "The Hindu": "https://www.thehindu.com/news/national/feeder/default.rss",
    "The Indian Express": "https://indianexpress.com/feed/",
    "Hindustan Times": "https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml",
    "Times of India": "https://timesofindia.indiatimes.com/rssfeedstopstories.cms",
    "Republic TV": "https://www.republicworld.com/rss/latest-news.xml"
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

# ADDED limit_per_outlet parameter here
async def fetch_latest_articles(limit_per_outlet: int = 3):
    """Fetches real articles from the RSS feeds."""
    all_articles = []
    
    async with httpx.AsyncClient() as client:
        for outlet, url in FEEDS.items():
            try:
                response = await client.get(url, headers=HEADERS, timeout=10.0)
                response.raise_for_status()
                
                feed = feedparser.parse(response.text)
                
                # CHANGED [:3] to [:limit_per_outlet]
                for entry in feed.entries[:limit_per_outlet]:
                    all_articles.append({
                        "outlet": outlet,
                        "headline": entry.title,
                        "url": entry.link
                    })
            except Exception as e:
                print(f"Failed to fetch {outlet}: {e}")
                
    return all_articles