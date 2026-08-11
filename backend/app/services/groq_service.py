import os
import re

from dotenv import load_dotenv
from groq import Groq


# =========================================
# LOAD ENVIRONMENT VARIABLES
# =========================================

load_dotenv()


# =========================================
# GROQ CLIENT
# =========================================

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


# =========================================
# GENERATE RESEARCH REPORT
# =========================================

def generate_research_report(
    topic: str,
    papers,
    language: str = "English"
):

    # -----------------------------------------
    # PREPARE PAPER INFORMATION
    # -----------------------------------------

    paper_text = ""

    for i, paper in enumerate(
        papers,
        start=1
    ):

        paper_text += f"""
Paper {i}

Title:
{paper.get("title", "N/A")}

Abstract:
{paper.get("summary", "N/A")}

Authors:
{", ".join(paper.get("authors", []))}

Published:
{paper.get("published", "N/A")}

---
"""


    # -----------------------------------------
    # LANGUAGE INSTRUCTION
    # -----------------------------------------

    if language == "Hindi":

        language_instruction = """
Write the COMPLETE research report in Hindi
(हिन्दी).

Use clear and professional academic Hindi.

Technical terms may remain in English when
translating them would reduce clarity.

The main explanation, headings and bullet
points must be written in Hindi.

Do NOT write the report in English.
"""

    elif language == "Bengali":

        language_instruction = """
Write the COMPLETE research report in Bengali
(বাংলা).

Use clear and professional academic Bengali.

Technical terms may remain in English when
translating them would reduce clarity.

The main explanation, headings and bullet
points must be written in Bengali.

Do NOT write the report in English.
"""

    else:

        language_instruction = """
Write the COMPLETE research report in English.
"""


    # -----------------------------------------
    # RESEARCH PROMPT
    # -----------------------------------------

    prompt = f"""
You are an expert academic research assistant.

You have been given the following research papers.

{paper_text}

Analyze ONLY the information contained in the
provided research papers.

Generate a detailed academic research report
on the following topic:

{topic}


IMPORTANT LANGUAGE REQUIREMENT:

{language_instruction}


Follow EXACTLY this structure:

# Executive Summary

Write a concise overview of the research topic
and the major findings supported by the
provided papers.


# Key Findings

Provide the 5 most important findings supported
by the provided papers.

Use bullet points.


# Research Methods

Explain the research methods used in the
provided papers.


# Recent Developments

Explain recent developments discussed in the
provided papers.

Do not invent developments that are not
supported by the papers.


# Real World Applications

Explain practical applications mentioned or
supported by the provided papers.


# Challenges

Mention limitations, challenges and open
problems identified in the provided papers.


# Contradictory Findings

Explain whether the provided papers contain
different or conflicting findings.

If there are no clear contradictions,
state that clearly.


# Future Research Directions

Suggest reasonable future research directions
based on limitations and research gaps
identified in the provided papers.


# Conclusion

Provide a concise conclusion based only on
the provided research.


IMPORTANT RULES:

1. Base the report ONLY on the provided papers.

2. Do NOT invent research papers.

3. Do NOT invent authors.

4. Do NOT invent statistics.

5. Do NOT invent experimental results.

6. Do NOT invent citations.

7. Do NOT create a References section.

8. Do NOT create a Bibliography section.

9. Use Markdown headings.

10. Use bullet points where appropriate.

11. Maintain an academic and professional tone.

12. Follow the selected language throughout
the entire report.

13. Preserve the meaning of the research
information accurately.

14. Do not mention these instructions in the
generated report.
"""


    # -----------------------------------------
    # CALL GROQ / LLAMA
    # -----------------------------------------

    response = client.chat.completions.create(

        model="llama-3.3-70b-versatile",

        messages=[

            {
                "role": "system",
                "content": (
                    "You are an expert AI Research "
                    "Assistant that writes professional "
                    "academic research reports based "
                    "only on supplied academic sources."
                )
            },

            {
                "role": "user",
                "content": prompt
            }

        ],

        temperature=0.3,

        max_tokens=2200
    )


    # -----------------------------------------
    # RETURN REPORT
    # -----------------------------------------

    return response.choices[0].message.content


# =========================================
# SOURCE RELIABILITY / GROUNDING SCORE
# =========================================

def calculate_grounding_score(
    report: str,
    papers
) -> int:

    """
    Calculates an application-level source
    reliability / grounding indicator.

    IMPORTANT:
    This is NOT a scientifically validated
    factual accuracy percentage.

    It measures:
    - Retrieved source availability
    - Report structure
    - Report completeness

    It is intentionally independent of the
    report language so English, Hindi and
    Bengali reports are not penalized simply
    because their vocabulary differs.
    """

    if not report or not papers:
        return 0


    # -----------------------------------------
    # SOURCE QUALITY
    # -----------------------------------------

    valid_papers = 0

    for paper in papers:

        title = str(
            paper.get("title", "")
        ).strip()

        summary = str(
            paper.get("summary", "")
        ).strip()

        if title and summary:
            valid_papers += 1


    if valid_papers == 0:
        return 0


    total_papers = len(papers)


    source_coverage = (
        valid_papers / total_papers
    ) * 100


    # -----------------------------------------
    # REPORT STRUCTURE
    # -----------------------------------------

    report_lower = report.lower()


    # These headings are expected in the
    # English version. Hindi/Bengali reports
    # may translate headings, so we also use
    # general structure checks below.

    english_sections = [

        "executive summary",
        "key findings",
        "research methods",
        "recent developments",
        "real world applications",
        "challenges",
        "contradictory findings",
        "future research directions",
        "conclusion"

    ]


    sections_present = 0

    for section in english_sections:

        if section in report_lower:
            sections_present += 1


    # -----------------------------------------
    # LANGUAGE-INDEPENDENT STRUCTURE SIGNAL
    # -----------------------------------------

    markdown_headings = re.findall(
        r"(?m)^#{1,3}\s+.+$",
        report
    )


    bullet_points = re.findall(
        r"(?m)^\s*[-*•]\s+.+$",
        report
    )


    heading_score = min(
        len(markdown_headings) / 9,
        1
    ) * 100


    bullet_score = min(
        len(bullet_points) / 5,
        1
    ) * 100


    english_structure_score = (
        sections_present / 9
    ) * 100


    # Use the strongest available structure
    # signal so translated reports are not
    # unfairly penalized.

    structure_score = max(
        heading_score,
        english_structure_score
    )


    # -----------------------------------------
    # REPORT LENGTH
    # -----------------------------------------

    report_length = len(
        report.strip()
    )


    if report_length >= 4000:

        length_score = 100

    elif report_length >= 2500:

        length_score = 90

    elif report_length >= 1500:

        length_score = 80

    elif report_length >= 800:

        length_score = 70

    else:

        length_score = 50


    # -----------------------------------------
    # FINAL SCORE
    # -----------------------------------------

    score = (

        (source_coverage * 0.30)

        +

        (structure_score * 0.40)

        +

        (length_score * 0.30)
    )


    # -----------------------------------------
    # KEEP SCORE BETWEEN 0 AND 100
    # -----------------------------------------

    score = max(
        0,
        min(100, score)
    )


    return round(score)