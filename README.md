# ResearchMind AI

## Multi-Agent Academic Research Assistant

ResearchMind AI is an AI-powered academic research assistant that helps users search academic papers, generate research reports, analyze contradictions, generate APA citations, support multiple languages, and export results as PDF.

### Main Features

- Academic paper search using arXiv
- AI-powered research report generation
- English, Hindi and Bengali support
- APA-style citation generation
- Agreement and contradiction analysis
- Source-grounding/reliability indicator
- Research history
- PDF export

### Technology Stack

**Frontend**
- React
- Vite
- Axios
- React Router

**Backend**
- Python
- FastAPI
- SQLAlchemy ORM
- SQLite

**AI**
- Groq API
- Llama 3.3 70B

**Research Source**
- arXiv

**PDF**
- jsPDF

### How It Works

1. User enters a research topic.
2. ResearchMind AI retrieves relevant papers from arXiv.
3. The retrieved papers are analyzed using Llama 3.3 70B through Groq API.
4. A structured research report is generated.
5. APA citations are generated.
6. Agreements and contradictions are analyzed.
7. A source-grounding/reliability score is displayed.
8. The results can be exported as a PDF.

### Multilingual Support

The system supports:

- English
- Hindi
- Bengali

The selected language is passed from the frontend to the backend and provided to the AI model as a language instruction.

### Team

**Code Catalyst**

- Subhankit Srivastava
- Amisha Srivastava