import arxiv


def search_papers(topic: str):

    client = arxiv.Client(
        page_size=5,
        delay_seconds=3,
        num_retries=2
    )

    search = arxiv.Search(
        query=topic,
        max_results=5,
        sort_by=arxiv.SortCriterion.Relevance,
        sort_order=arxiv.SortOrder.Descending
    )

    papers = []

    try:
        for result in client.results(search):

            papers.append({
                "title": result.title,
                "summary": result.summary,
                "authors": [author.name for author in result.authors],
                "published": result.published.strftime("%Y-%m-%d"),
                "pdf_url": result.pdf_url,
                "entry_id": result.entry_id
            })

            if len(papers) >= 5:
                break

    except Exception as e:
        print("⚠️ arXiv temporarily unavailable:", e)
        return []

    return papers