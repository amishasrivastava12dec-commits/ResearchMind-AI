# =========================================
# APA CITATION SERVICE
# =========================================

def generate_apa_citations(papers):

    citations = []

    if not papers:
        return citations

    for paper in papers:

        # -----------------------------------------
        # AUTHORS
        # -----------------------------------------

        authors = paper.get("authors", [])

        if authors:

            author_text = ", ".join(
                str(author).strip()
                for author in authors
                if author
            )

        else:
            author_text = "Unknown Author"


        # -----------------------------------------
        # YEAR
        # -----------------------------------------

        published = str(
            paper.get("published", "")
        ).strip()

        year = (
            published[:4]
            if len(published) >= 4
            else "n.d."
        )


        # -----------------------------------------
        # TITLE
        # -----------------------------------------

        title = str(
            paper.get(
                "title",
                "Unknown Title"
            )
        ).strip()


        # -----------------------------------------
        # ARXIV ID
        # -----------------------------------------

        entry_id = str(
            paper.get(
                "entry_id",
                ""
            )
        ).strip()


        # -----------------------------------------
        # BUILD APA-STYLE CITATION
        # -----------------------------------------

        if entry_id:

            citation = (
                f"{author_text}. "
                f"({year}). "
                f"{title}. "
                f"arXiv. "
                f"{entry_id}"
            )

        else:

            citation = (
                f"{author_text}. "
                f"({year}). "
                f"{title}. "
                f"arXiv."
            )


        citations.append(citation)


    return citations