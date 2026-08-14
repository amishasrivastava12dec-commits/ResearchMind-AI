# ResearchMind AI - Setup Guide

## Requirements

Python 3.11, Node.js, npm, Git and a Groq API key are required.

## Backend

Open the backend folder, create and activate a Python 3.11 virtual environment, and install the required packages using:

pip install -r requirements.txt

Create a .env file inside the backend folder and add:

GROQ_API_KEY=YOUR_GROQ_API_KEY

Start the backend using:

python -m uvicorn app.main:app --reload

Backend URL:
http://127.0.0.1:8000

## Frontend

Open a new terminal in the frontend folder and run:

npm install

Then run:

npm run dev

Open the URL provided by Vite, normally:

http://localhost:5173

## Usage

1. Open the application.
2. Sign up and log in.
3. Enter a research topic.
4. Generate the research.
5. View the research report.
6. View academic papers.
7. View APA citations/bibliography.
8. View the research analysis