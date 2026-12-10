import os
import json
import asyncio
from groq import AsyncGroq
from dotenv import load_dotenv

load_dotenv()
client = AsyncGroq(api_key=os.getenv("GROQ_API_KEY"))

async def analyze_and_cluster_news(raw_articles: list):
    if not raw_articles:
        return []

    articles_json = json.dumps(raw_articles, indent=2)

    prompt = f"""
    You are an expert, neutral political journalist and media analyst in India.
    I have a list of raw news articles from 6 different Indian outlets (NDTV, The Hindu, The Indian Express, Hindustan Times, Times of India, Republic TV).
    
    Your task is to:
    1. Group the articles into 3 to 4 broad "Clusters" based on the main topics of the day (e.g., "Politics", "Business", "Sports", "International"). Even if outlets are covering slightly different angles of the same topic, group them together.
    2. For each Cluster, write a 2-sentence neutral summary of the core facts.
    3. For each Cluster, identify a "blindspot" (e.g., "Left-leaning outlets focused on X, while Right-leaning outlets ignored it"). If there is no clear blindspot, set it to null.
    4. For each article IN the cluster, write a 4-5 line "Framing Analysis" explaining what this specific outlet emphasizes, what they hide/ignore, and their underlying bias.
    5. Assign a "bias" label to the outlet based on your knowledge (Left, Left-Center, Center, Right-Center, Right).

    You MUST return the response in STRICT JSON format matching this exact structure, with no markdown formatting or backticks:
    {{
      "clusters": [
        {{
          "id": "cluster_1",
          "topic": "Short title of the story",
          "neutralSummary": "2 sentences of neutral facts.",
          "blindspot": "Description of what was ignored, or null.",
          "articles": [
            {{
              "id": "art_1",
              "outletName": "Name of Outlet",
              "bias": "Center-Right",
              "headline": "Original headline",
              "analysis": "4-5 lines of framing analysis.",
              "url": "Original URL"
            }}
          ]
        }}
      ]
    }}

    Here are the raw articles:
    {articles_json}
    """

    max_retries = 3
    for attempt in range(max_retries):
        try:
            completion = await client.chat.completions.create(
                # Use Groq's current production model
                model="openai/gpt-oss-120b", 
                messages=[
                    {"role": "system", "content": "You are a helpful assistant that always outputs valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.2,
                max_tokens=4000,
                response_format={"type": "json_object"}
            )
            
            text = completion.choices[0].message.content.strip()
            
            if text.startswith("```json"):
                text = text[7:-3]
            elif text.startswith("```"):
                text = text[3:-3]
                
            data = json.loads(text)
            return data.get("clusters", [])
            
        except Exception as e:
            error_msg = str(e)
            print(f"Attempt {attempt + 1} failed: {error_msg}")
            
            if attempt == max_retries - 1:
                print("❌ Max retries reached. Groq API is unavailable.")
                return []
            
            print("Waiting 3 seconds before retrying...")
            await asyncio.sleep(3)