export const mockClusters = [
    {
        id: "cluster_001",
        topic: "Union Budget 2026",
        neutralSummary: "The government announced a new tax slab for the middle class and increased defense spending by 12%.",
        blindspot: "Left-leaning outlets heavily covered the lack of healthcare funding, while right-leaning outlets focused on the tax cuts.",
        articles: [
            {
                id: "art_1",
                outletName: "NDTV",
                bias: "Left-Center",
                headline: "Middle class gets relief, but healthcare sector left wanting",
                analysis: "NDTV emphasizes the positive impact of the new tax slabs on the middle class but heavily critiques the government for ignoring public health infrastructure. It highlights expert opinions on underfunded hospitals, a point completely omitted by right-leaning outlets.",
                url: "https://www.ndtv.com/business/budget"
            },
            {
                id: "art_2",
                outletName: "Times of India",
                bias: "Right-Center",
                headline: "Historic tax cut for middle class, defense budget boosted",
                analysis: "TOI focuses almost exclusively on the economic boost from tax relief and the 12% increase in defense spending. It frames the budget as a strong step toward national security and economic growth, while completely ignoring the lack of allocated funds for the healthcare sector.",
                url: "https://timesofindia.indiatimes.com/business/india-business"
            },
            {
                id: "art_3",
                outletName: "The Hindu",
                bias: "Left-Center",
                headline: "Budget 2026: A missed opportunity for social sector reform",
                analysis: "The Hindu takes a critical stance, arguing that while the tax cuts are a temporary relief, the government failed to address systemic issues in education and healthcare. It emphasizes the long-term fiscal deficit implications that other outlets downplayed.",
                url: "https://www.thehindu.com/business/budget/"
            },
            {
                id: "art_4",
                outletName: "Republic TV",
                bias: "Right",
                headline: "Budget 2026: A nationalist push for a stronger India",
                analysis: "Republic TV frames the budget primarily through a national security lens, praising the defense allocations. It portrays the tax cuts as a reward for the middle class, while dismissing criticisms of social sector funding as 'negative narratives' from the opposition.",
                url: "https://www.republicworld.com/india/"
            }
        ]
    },
    {
        id: "cluster_002",
        topic: "Electoral Bonds Verdict",
        neutralSummary: "The Supreme Court struck down the electoral bonds scheme, calling it unconstitutional.",
        blindspot: null,
        articles: [
            {
                id: "art_5",
                outletName: "The Hindu",
                bias: "Left-Center",
                headline: "Supreme Court delivers major blow to opaque political funding",
                analysis: "The Hindu celebrates the verdict as a massive victory for democracy and transparency. It emphasizes the historical context of anonymous donations and the court's strong stance against corporate influence in politics.",
                url: "https://www.thehindu.com/news/national/"
            },
            {
                id: "art_6",
                outletName: "Republic TV",
                bias: "Right",
                headline: "SC scraps electoral bonds: Major headache for political parties",
                analysis: "Republic TV focuses on the immediate logistical fallout, framing the verdict as a chaotic headache for parties who now have to return funds. It emphasizes the disruption to upcoming elections rather than the transparency aspect highlighted by other outlets.",
                url: "https://www.republicworld.com/india/"
            }
        ]
    }
];