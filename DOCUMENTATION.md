ResearchMind AI - Project Documentation

1. Project Overview

ResearchMind AI is a Multi-Agent Academic Research Assistant designed to simplify the academic research process.

The system allows users to enter a research topic and retrieve relevant academic papers, generate an AI-based research report, generate APA citations, analyze agreements and contradictions between papers, view a source-grounding/reliability indicator, save research history, and export research results as PDF.

The system also supports multilingual research output in English, Hindi, and Bengali.

---

2. Objectives

The main objectives of ResearchMind AI are:

- Reduce the time required for academic research.
- Retrieve relevant academic research papers automatically.
- Generate structured research reports using AI.
- Analyze information from multiple research papers.
- Identify agreements and contradictions between research papers.
- Generate APA-style citations.
- Provide research output in multiple languages.
- Store users' research history.
- Allow research results to be exported as PDF.

---

3. System Workflow

The overall workflow of ResearchMind AI is:

User
  |
  | Research Topic + Selected Language
  v
React Frontend
  |
  | API Request
  v
FastAPI Backend
  |
  +----------------------+
  |                      |
  v                      v
arXiv Paper Search    Authentication
  |                      |
  v                      v
Research Papers       SQLite Database
  |
  v
AI Processing
  |
  v
Groq API
  |
  v
Llama 3.3 70B
  |
  +----------------+----------------+
  |                |                |
  v                v                v
Research       Contradiction      APA
Report          Analysis         Citations
  |
  v
Source-Grounding /
Reliability Score
  |
  v
Frontend Results
  |
  v
PDF Export

---

4. Frontend Architecture

The frontend is developed using React and Vite.

React is used to create the interactive user interface, while Vite is used as the development and build tool.

The frontend contains pages such as:

- Login
- Signup
- Home

React Router is used for navigation between pages.

Axios is used to communicate with the FastAPI backend.

The frontend displays:

- Research report
- Research papers
- APA citations
- Contradiction analysis
- Source-grounding/reliability score
- Research history

---

5. Backend Architecture

The backend is developed using Python and FastAPI.

FastAPI provides the API endpoints required by the frontend.

The backend is divided into separate modules and services so that each part of the application has a specific responsibility.

The main backend structure is:

backend/app/
│
├── api/
│   ├── auth/
│   │   ├── routes.py
│   │   └── schemas.py
│   │
│   └── routes.py
│
├── config/
│   └── settings.py
│
├── database/
│   ├── auth.py
│   ├── database.py
│   └── models.py
│
├── models/
│   └── schemas.py
│
├── services/
│   ├── analysis_service.py
│   ├── arxiv_service.py
│   ├── citation_service.py
│   └── groq_service.py
│
├── utils/
│   └── helpers.py
│
└── main.py

---

6. Academic Paper Retrieval

ResearchMind AI uses arXiv as its academic research-paper source.

When a user enters a research topic, the backend sends the topic to the arXiv service.

The service retrieves relevant research papers and their available metadata, such as:

- Paper title
- Authors
- Abstract
- Publication information
- Paper identifier

The retrieved papers are then passed to the AI and analysis services.

---

7. AI Research Report Generation

The AI layer uses the Groq API with the Llama 3.3 70B model.

The retrieved research papers are provided as context to the AI model.

The model is instructed to analyze the provided papers and generate a structured academic report.

The report can contain sections such as:

- Executive Summary
- Key Findings
- Research Methods
- Recent Developments
- Real-World Applications
- Challenges
- Contradictory Findings

The system instructs the model to use only the information provided by the retrieved papers and avoid inventing unsupported information.

---

8. Multilingual Feature

ResearchMind AI supports:

- English
- Hindi
- Bengali

The user selects a language from the frontend.

The selected language is sent to the backend along with the research request.

The backend provides the selected language as an instruction to the AI model.

The same research workflow can therefore generate the report in different supported languages.

The multilingual workflow is:

User selects language
        |
        v
React Frontend
        |
        v
FastAPI Backend
        |
        v
Language Instruction
        |
        v
Groq API
        |
        v
Llama 3.3 70B
        |
        v
Multilingual Research Output

---

9. APA Citation Generation

The citation service generates APA-style citation entries using the metadata retrieved from the research papers.

Citation information may include:

- Authors
- Publication year
- Paper title
- arXiv information
- Paper identifier

The citations are displayed separately so users can identify the sources used in the research.

---

10. Contradiction Analysis

The contradiction analysis service compares the information available from multiple research papers.

The AI analysis is organized into three sections:

Agreements

Identifies common conclusions or findings supported by the provided papers.

Contradictions

Identifies conflicting findings, different conclusions, or differences between the papers.

If there are no clear contradictions, the system can state that no clear contradictions were identified.

Overall Analysis

Explains possible reasons for differences between findings.

These may include:

- Research methodology
- Dataset
- Sample size
- Experimental conditions
- Research environment
- Evaluation metrics
- Study limitations

The analysis is based on the information provided by the retrieved papers.

---

11. Source-Grounding / Reliability Indicator

ResearchMind AI provides a source-grounding/reliability indicator for the generated research report.

The purpose of this indicator is to provide an estimate of how closely the generated report is grounded in the retrieved research papers.

The score may vary depending on the generated content, retrieved sources, and language.

The score should be treated as an internal indicator rather than a scientifically validated probability of correctness.

Users should still verify important information against the original research papers.

---

12. User Authentication

ResearchMind AI provides user authentication functionality.

Users can:

- Create an account using the signup functionality.
- Log in to the application.
- Access research functionality after authentication.

Authentication-related backend components include:

- Authentication routes
- Authentication schemas
- Database authentication functionality

User-specific research history can be associated with the user's username.

---

13. Research History

ResearchMind AI uses SQLite and SQLAlchemy ORM to store research history.

When a user generates research, the research topic and generated report can be stored in the database.

Users can:

- View previous research.
- Delete an individual history item.
- Delete all history items.

This allows users to access their previous research sessions.

---

14. Database

SQLite is used as the database for the project prototype.

SQLAlchemy ORM is used to interact with the SQLite database.

The database is used for application data such as:

- User-related authentication information.
- Research history.

SQLite was selected because it is lightweight and does not require a separate database server for local development.

---

15. PDF Export

The frontend uses jsPDF for PDF generation.

The research results displayed by the application can be exported into a PDF document.

This provides users with a convenient way to save and share their generated research.

---

16. API Structure

The FastAPI backend provides endpoints for communication between the frontend and backend.

Authentication

Authentication routes handle operations such as signup and login.

Research

/research

This endpoint processes a research request and returns the generated research results.

Research History

/history/{username}

This endpoint retrieves the research history associated with a username.

Delete History Item

/history/{username}/{history_id}

This endpoint deletes an individual research history item.

Delete All History

/history/{username}

This endpoint deletes all research history associated with a username.

---

17. Technology Stack

Frontend

- React
- Vite
- Axios
- React Router
- jsPDF

Backend

- Python
- FastAPI
- Pydantic
- SQLAlchemy ORM
- SQLite

Artificial Intelligence

- Groq API
- Llama 3.3 70B

Academic Research

- arXiv

---

18. Why These Technologies Were Used

React

React provides a component-based approach for building an interactive research interface.

FastAPI

FastAPI provides a lightweight and fast Python framework for building the backend APIs.

SQLAlchemy ORM

SQLAlchemy allows the application to work with the database using Python objects and models instead of writing raw SQL for every database operation.

SQLite

SQLite is lightweight and suitable for a prototype because it does not require a separate database server.

Groq and Llama 3.3 70B

Groq provides access to the Llama language model with fast inference, making it suitable for generating research reports and performing paper analysis.

arXiv

arXiv provides access to academic research papers that can be used as the source material for the research assistant.

jsPDF

jsPDF allows the frontend to generate PDF documents directly from the research results.

---

19. Security

The Groq API key is stored using an environment variable rather than directly inside the source code.

The ".env" file should not be uploaded to GitHub.

Sensitive information such as:

- API keys
- Passwords
- Authentication secrets
- Private credentials

should never be publicly shared.

---

20. Advantages

ResearchMind AI provides:

- Automated academic paper retrieval.
- AI-generated research reports.
- Multilingual research output.
- APA citation generation.
- Contradiction analysis.
- Source-grounding/reliability indication.
- User authentication.
- Research history.
- PDF export.
- Modular backend architecture.

---

21. Limitations

The current prototype has some limitations:

- The quality of the report depends on the retrieved research papers and AI model.
- arXiv is currently the primary academic research source.
- The reliability indicator is not a scientifically validated accuracy measurement.
- Multilingual output quality can vary between languages.
- AI-generated research should be reviewed against the original papers before academic submission.
- The prototype is primarily designed for local development.

---

22. Future Scope

Possible future improvements include:

- Integration with additional academic databases.
- Support for additional languages.
- Improved citation verification.
- Advanced paper comparison.
- Improved source-grounding evaluation.
- Cloud deployment.
- Advanced authentication.
- Collaborative research features.
- Advanced research visualization.
- Improved PDF formatting.

---

23. Conclusion

ResearchMind AI demonstrates how artificial intelligence, academic paper retrieval, natural language processing, and modern web technologies can be combined to create an academic research assistant.

The system provides an end-to-end workflow from research topic input to academic paper retrieval, AI report generation, multilingual output, APA citation generation, contradiction analysis, research history, source-grounding/reliability indication, and PDF export.