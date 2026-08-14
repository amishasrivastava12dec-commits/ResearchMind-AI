# ResearchMind AI

ResearchMind AI is a multi-agent academic research assistant designed to simplify the academic research process.

## Features

- User Signup and Login
- Academic paper search using arXiv
- AI-powered research report generation
- Structured research reports
- APA citations and bibliography
- Research paper analysis
- Contradiction analysis
- React-based frontend
- FastAPI backend
- Groq Llama AI integration

## Research Report Includes

- Executive Summary
- Key Findings
- Research Methods
- Recent Developments
- Real-World Applications
- Challenges
- Contradictory Findings

## Technology Stack

Frontend:
- React
- Vite
- JavaScript
- Axios
- React Router

Backend:
- Python
- FastAPI
- Uvicorn
- Pydantic

AI:
- Groq API
- Llama

Research:
- arXiv API

Authentication:
- bcrypt
- User Signup and Login

## How It Works

User
↓
Signup / Login
↓
Enter Research Topic
↓
Search Academic Papers
↓
Analyze Papers
↓
Generate AI Research Report
↓
Generate APA Citations / Bibliography
↓
Analyze Contradictions
↓
Display Results

## Project Structure

ResearchMind-AI/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── config/
│   │   ├── database/
│   │   ├── models/
│   │   ├── services/
│   │   └── utils/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── README.md
├── SETUP.md
└── DOCUMENTATION.md

## Installation

Clone the repository:

git clone https://github.com/amishasrivastava12dec-commits/ResearchMind-AI.git

For complete installation instructions, see SETUP.md.

## Running the Backend

cd backend

python -m uvicorn app.main:app --reload

Backend URL:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs

## Running the Frontend

cd frontend

npm install

npm run dev

Frontend URL:

http://localhost:5173

## Groq API Key

Create a .env file inside the backend folder:

GROQ_API_KEY=YOUR_GROQ_API_KEY

Do not share or upload the API key publicly.

## Usage

1. Open the application.
2. Create an account using Signup.
3. Log in using your email and password.
4. Enter a research topic.
5. Generate the research.
6. View the generated research report.
7. View the academic papers.
8. View APA citations and bibliography.
9. View the research analysis and contradictions.

## Documentation

SETUP.md contains installation and setup instructions.

DOCUMENTATION.md contains detailed project documentation.

## Purpose

ResearchMind AI combines academic paper retrieval, AI-powered research analysis, report generation, citation generation, and contradiction analysis into one application.

## Author

Amisha Srivastava
(B.Tech Information Technology)
Subhankit Srivastava
(B.Tech in Electrical)
## License

This project is developed for academic and educational purposes.