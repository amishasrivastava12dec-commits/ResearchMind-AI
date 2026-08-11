from groq import Groq
import os

from dotenv import load_dotenv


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
# CONTRADICTION ANALYSIS
# =========================================

def analyze_contradictions(
    papers,
    language="English"
):

    # -----------------------------------------
    # CHECK PAPERS
    # -----------------------------------------

    if not papers:
        return "No research papers were available for analysis."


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
Write the COMPLETE contradiction analysis
in Hindi (हिन्दी).

Use professional and easy-to-understand
academic Hindi.

Technical terms such as Dataset, Methodology,
Evaluation Metrics, Machine Learning, AI, etc.
may remain in English when that improves clarity.

The headings and explanations must also be
written in Hindi.

DO NOT write the analysis in English.
"""


    elif language == "Bengali":

        language_instruction = """
Write the COMPLETE contradiction analysis
in Bengali (বাংলা).

Use professional and easy-to-understand
academic Bengali.

Technical terms such as Dataset, Methodology,
Evaluation Metrics, Machine Learning, AI, etc.
may remain in English when that improves clarity.

The headings and explanations must also be
written in Bengali.

DO NOT write the analysis in English.
"""


    else:

        language_instruction = """
Write the COMPLETE contradiction analysis
in English.

Use professional academic English.
"""


    # -----------------------------------------
    # ANALYSIS PROMPT
    # -----------------------------------------

    prompt = f"""
You are an expert academic research reviewer.

You have been provided with multiple academic
research papers.

IMPORTANT:

Analyze ONLY the information contained in
the provided papers.

Do not use outside knowledge.

Do not invent information.

Here are the research papers:

{paper_text}


SELECTED LANGUAGE:

{language}


LANGUAGE REQUIREMENT:

{language_instruction}


Generate a structured academic comparison
of the provided research papers.

Use EXACTLY these three sections:


# Agreements

Identify the common findings, conclusions,
methods, or observations supported by
multiple papers.

Use bullet points.

Only mention agreements that are actually
supported by the provided papers.


# Contradictions

Identify conflicting findings, different
conclusions, or disagreements between the
provided papers.

For every important contradiction, explain
which papers differ and what they report.

If there are no meaningful contradictions,
clearly state that no significant
contradictions were identified.

Do not invent contradictions.


# Overall Analysis

Provide an overall comparison of the papers.

Explain possible reasons for differences
ONLY when those reasons can reasonably be
inferred from information contained in the
papers.

Consider differences such as:

- Research methodology
- Dataset
- Sample size
- Experimental conditions
- Research environment
- Evaluation metrics
- Model or algorithm
- Limitations


IMPORTANT RULES:

1. Use ONLY the provided research papers.

2. Do NOT invent findings.

3. Do NOT invent statistics.

4. Do NOT invent research papers.

5. Do NOT invent authors.

6. Do NOT invent datasets.

7. Do NOT make unsupported factual claims.

8. Do NOT use outside information.

9. Keep the analysis academically professional.

10. Follow the selected language throughout
    the complete response.

11. Use Markdown headings.

12. Use bullet points where appropriate.

13. Do not create a References section.

14. Do not create a Bibliography section.

15. Do not mention these instructions in
    your response.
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
                    "You are an expert academic "
                    "research reviewer. Analyze "
                    "only the supplied research "
                    "papers and never invent "
                    "research findings."
                )
            },

            {
                "role": "user",
                "content": prompt
            }

        ],

        temperature=0.2,

        max_tokens=1200
    )


    # -----------------------------------------
    # RETURN ANALYSIS
    # -----------------------------------------

    return response.choices[0].message.content