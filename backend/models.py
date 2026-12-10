from pydantic import BaseModel
from typing import List, Optional

class Article(BaseModel):
    id: str
    outletName: str
    bias: str
    headline: str
    analysis: str
    url: str

class Cluster(BaseModel):
    id: str
    topic: str
    neutralSummary: str
    blindspot: Optional[str] = None
    articles: List[Article]