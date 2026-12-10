from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from services.rss_fetcher import fetch_latest_articles
from services.ai_analyzer import analyze_and_cluster_news
from services.dynamodb_cache import get_cached_clusters, save_clusters_to_cache, CACHE_TTL_SECONDS
from mangum import Mangum

app = FastAPI(title="Parallel Press API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def fetch_and_cache():
    """Helper function to fetch, analyze, and save data."""
    print("🐢 Fetching fresh news and calling AI...")
    raw_articles = await fetch_latest_articles(limit_per_outlet=5)
    if raw_articles:
        clusters = await analyze_and_cluster_news(raw_articles)
        if clusters:
            save_clusters_to_cache(clusters)
            print("✅ Background cache refresh complete.")

@app.get("/")
def health_check():
    return {"status": "healthy", "project": "Parallel Press"}

@app.get("/api/clusters")
async def get_clusters(background_tasks: BackgroundTasks):
    cached_clusters, age_seconds = get_cached_clusters()
    
    # 1. Fresh Cache (Less than 30 mins old)
    if cached_clusters and age_seconds < CACHE_TTL_SECONDS:
        print(f"⚡ Serving fresh cache (Age: {int(age_seconds)}s)")
        return {"clusters": cached_clusters, "source": "fresh_cache"}
    
    # 2. Stale Cache (Older than 30 mins)
    elif cached_clusters:
        print(f"🟡 Serving stale cache (Age: {int(age_seconds)}s). Triggering background refresh.")
        # This runs AFTER the user gets their response
        background_tasks.add_task(fetch_and_cache) 
        return {"clusters": cached_clusters, "source": "stale_cache"}
    
    # 3. Empty Cache (First ever request)
    else:
        print("🥶 Cache empty. Blocking fetch...")
        await fetch_and_cache() # Blocks the user for ~10 seconds
        
        # Fetch the newly saved data to return
        new_clusters, _ = get_cached_clusters()
        return {"clusters": new_clusters or [], "source": "live_api"}

handler = Mangum(app)