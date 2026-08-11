import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import api from "../services/api";
import "./Home.css";

function BrainLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <path
        d="M27 12C20 7 12 12 13 20C7 21 5 28 9 33C5 39 9 47 16 47C17 55 25 58 31 53"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M37 12C44 7 52 12 51 20C57 21 59 28 55 33C59 39 55 47 48 47C47 55 39 58 33 53"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M32 11V53"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M18 20C23 20 24 25 20 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M46 20C41 20 40 25 44 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M16 36C21 33 24 37 22 41"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M48 36C43 33 40 37 42 41"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Home() {
  const navigate = useNavigate();

  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("English");

  const [report, setReport] = useState("");
  const [papers, setPapers] = useState([]);
  const [citations, setCitations] = useState([]);
  const [analysis, setAnalysis] = useState("");
  const [accuracy, setAccuracy] = useState(null);

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("report");

  const username = localStorage.getItem("username");

  // =========================
  // LOAD SEARCH HISTORY
  // =========================

  const loadHistory = async () => {
    if (!username) return;

    try {
      const response = await api.get(`/history/${username}`);

      setHistory(response.data || []);
    } catch (error) {
      console.error("Failed to load history:", error);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    localStorage.removeItem("username");
    navigate("/");
  };

  // =========================
  // GENERATE RESEARCH
  // =========================

  const generateResearch = async () => {
    if (!topic.trim()) {
      alert("Please enter a research topic.");
      return;
    }

    try {
      setLoading(true);

      // Clear previous accuracy while generating
      setAccuracy(null);

      const response = await api.post("/research", {
        topic: topic,
        username: username,
        language: language,
      });

      setReport(response.data.report || "");

      setPapers(response.data.papers || []);

      setCitations(response.data.citations || []);

      setAnalysis(response.data.analysis || "");

      // Get source-grounding score from backend
      setAccuracy(
        typeof response.data.accuracy === "number"
          ? response.data.accuracy
          : null
      );

      setActiveSection("report");

      await loadHistory();
    } catch (error) {
      console.error("Research error:", error);

      if (error.response?.data?.detail) {
        alert(error.response.data.detail);
      } else {
        alert("Failed to generate research.");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // OPEN HISTORY ITEM
  // =========================

  const openHistoryItem = (item) => {
    setTopic(item.topic);

    setReport(item.report || "");

    // Old history entries do not contain
    // an accuracy score.
    setAccuracy(null);

    setActiveSection("report");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // DELETE ONE HISTORY ITEM
  // =========================

  const deleteHistory = async (historyId) => {
    try {
      await api.delete(
        `/history/${username}/${historyId}`
      );

      setHistory((previous) =>
        previous.filter(
          (item) => item.id !== historyId
        )
      );
    } catch (error) {
      console.error(
        "Delete history error:",
        error
      );

      alert("Failed to delete history.");
    }
  };

  // =========================
  // DELETE ALL HISTORY
  // =========================

  const clearAllHistory = async () => {
    if (history.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all search history?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/history/${username}`);

      setHistory([]);
    } catch (error) {
      console.error(
        "Clear history error:",
        error
      );

      alert("Failed to clear history.");
    }
  };

  // =========================
  // PDF DOWNLOAD
  // =========================

  const downloadPDF = () => {
    if (!report) {
      alert(
        "Please generate a research report first."
      );

      return;
    }

    const doc = new jsPDF();

    const margin = 15;
    const width = 180;
    const pageHeight = 280;

    let y = 20;

    const addText = (text, size = 11) => {
      doc.setFontSize(size);

      const lines = doc.splitTextToSize(
        String(text),
        width
      );

      lines.forEach((line) => {
        if (y > pageHeight) {
          doc.addPage();
          y = 20;
        }

        doc.text(line, margin, y);

        y += 6;
      });

      y += 4;
    };

    doc.setFontSize(20);

    doc.text(
      "ResearchMind AI",
      margin,
      y
    );

    y += 12;

    doc.setFontSize(14);

    doc.text(
      `Research Topic: ${topic}`,
      margin,
      y
    );

    y += 12;

    addText(
      `Report Language: ${language}`,
      11
    );

    addText(report, 11);

    // =========================
    // ACCURACY IN PDF
    // =========================

    if (accuracy !== null) {
      addText(
        `Source-Grounding Score: ${accuracy}%`,
        14
      );

      addText(
        "This score indicates how closely the generated report is grounded in the retrieved academic papers.",
        10
      );
    }

    // =========================
    // PAPERS
    // =========================

    if (papers.length > 0) {
      addText(
        "Research Papers",
        16
      );

      papers.forEach(
        (paper, index) => {
          addText(
            `${index + 1}. ${paper.title}`,
            11
          );

          addText(
            `Authors: ${
              paper.authors?.join(", ") ||
              "N/A"
            }`,
            10
          );

          addText(
            `Published: ${
              paper.published ||
              "N/A"
            }`,
            10
          );
        }
      );
    }

    // =========================
    // APA CITATIONS
    // =========================

    if (citations.length > 0) {
      addText(
        "APA Citations",
        16
      );

      citations.forEach(
        (citation, index) => {
          addText(
            `${index + 1}. ${citation}`,
            10
          );
        }
      );
    }

    // =========================
    // CONTRADICTION ANALYSIS
    // =========================

    if (analysis) {
      addText(
        "Contradiction Analysis",
        16
      );

      addText(
        analysis,
        10
      );
    }

    const filename =
      topic
        .trim()
        .replace(
          /[^a-z0-9]/gi,
          "_"
        )
        .substring(0, 50);

    doc.save(
      `ResearchMind_${filename}.pdf`
    );
  };

  // =========================
  // SCROLL TO SECTION
  // =========================

  const showSection = (section) => {
    setActiveSection(section);

    const element =
      document.getElementById(section);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // =========================
  // ACCURACY LABEL
  // =========================

  const getAccuracyLabel = () => {
    if (accuracy === null) {
      return "";
    }

    if (accuracy >= 90) {
      return "Highly Grounded";
    }

    if (accuracy >= 75) {
      return "Well Grounded";
    }

    if (accuracy >= 60) {
      return "Moderately Grounded";
    }

    return "Low Grounding";
  };

  // =========================
  // PAGE
  // =========================

  return (
    <div className="research-page">

      {/* ================= HEADER ================= */}

      <header className="top-header">

        <div className="brand-section">

          <div className="brain-logo">
            <BrainLogo />
          </div>

          <div>

            <h1>
              ResearchMind AI
            </h1>

            <p>
              Multi-Agent Academic Research Assistant
            </p>

          </div>

        </div>

        <div className="user-section">

          <span>
            👤 Welcome, {username}
          </span>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </header>


      {/* ================= MAIN LAYOUT ================= */}

      <div className="dashboard">

        {/* ================= SIDEBAR ================= */}

        <aside className="sidebar">

          {/* ================= HISTORY ================= */}

          <div className="history-card">

            <div className="history-title">

              <h2>
                ◷ Search History
              </h2>

              <button
                className="history-trash"
                onClick={clearAllHistory}
                title="Delete all history"
              >
                🗑
              </button>

            </div>

            <div className="history-list">

              {history.length === 0 ? (

                <div className="empty-history">
                  No searches yet.
                </div>

              ) : (

                history.map((item) => (

                  <div
                    className="history-item"
                    key={item.id}
                    onClick={() =>
                      openHistoryItem(item)
                    }
                  >

                    <div className="history-content">

                      <strong>
                        {item.topic}
                      </strong>

                      <small>
                        ◷ Research saved
                      </small>

                    </div>

                    <button
                      className="delete-history-btn"
                      onClick={(event) => {

                        event.stopPropagation();

                        deleteHistory(
                          item.id
                        );

                      }}
                      title="Delete"
                    >
                      🗑
                    </button>

                  </div>

                ))

              )}

            </div>

            {history.length > 0 && (

              <button
                className="clear-history-btn"
                onClick={clearAllHistory}
              >
                🗑 Clear All History
              </button>

            )}

          </div>


          {/* ================= SEARCH BOX ================= */}

          <div className="search-card">

            {/* LANGUAGE SELECTOR */}

            <label
              className="language-label"
            >
              Report Language
            </label>

            <select
              className="language-select"
              value={language}
              onChange={(event) =>
                setLanguage(
                  event.target.value
                )
              }
            >

              <option value="English">
                🇬🇧 English
              </option>

              <option value="Hindi">
                🇮🇳 हिन्दी (Hindi)
              </option>

              <option value="Bengali">
                🇮🇳 বাংলা (Bengali)
              </option>

            </select>


            {/* TOPIC INPUT */}

            <input
              type="text"
              value={topic}
              onChange={(event) =>
                setTopic(event.target.value)
              }
              onKeyDown={(event) => {

                if (event.key === "Enter") {
                  generateResearch();
                }

              }}
              placeholder="Enter Research Topic..."
            />


            {/* GENERATE BUTTON */}

            <button
              className="generate-btn"
              onClick={generateResearch}
              disabled={loading}
            >
              {loading
                ? "🔄 Generating..."
                : "⌕ Generate Research"}
            </button>


            {/* PDF BUTTON */}

            <button
              className="pdf-btn"
              onClick={downloadPDF}
            >
              ↓ Download PDF
            </button>


            <div className="history-tip">

              💡 Your search history is saved to
              your account and can be accessed
              from any device.

            </div>

          </div>

        </aside>


        {/* ================= MAIN CONTENT ================= */}

        <main className="main-content">

          {/* ================= TOP TITLE ================= */}

          <div className="topic-header">

            <div>

              <h2>
                📄{" "}
                {topic ||
                  "Research Workspace"}
              </h2>

              <span>

                {report
                  ? "Research generated successfully"
                  : "Enter a topic to begin your research"}

              </span>

            </div>

            {report && (

              <span className="generated-status">
                ✓ Generated
              </span>

            )}

          </div>


          {/* ================= TABS ================= */}

          <div className="tabs">

            <button
              className={
                activeSection === "report"
                  ? "tab active purple"
                  : "tab purple"
              }
              onClick={() =>
                showSection("report")
              }
            >
              📄 Research Report
            </button>


            <button
              className={
                activeSection === "papers"
                  ? "tab active blue"
                  : "tab blue"
              }
              onClick={() =>
                showSection("papers")
              }
            >
              ▤ Papers ({papers.length})
            </button>


            <button
              className={
                activeSection === "citations"
                  ? "tab active green"
                  : "tab green"
              }
              onClick={() =>
                showSection("citations")
              }
            >
              📖 APA Citations ({citations.length})
            </button>


            <button
              className={
                activeSection === "analysis"
                  ? "tab active orange"
                  : "tab orange"
              }
              onClick={() =>
                showSection("analysis")
              }
            >
              ⚖ Contradiction Analysis
            </button>

          </div>


          {/* ================= REPORT ================= */}

          <section
            id="report"
            className="report-card"
          >

            <div className="section-heading purple-text">

              <span>▤</span>

              <h2>
                AI Research Report
              </h2>

            </div>


            {loading ? (

              <div className="loading-box">

                <div className="loader"></div>

                <p>
                  ResearchMind AI is generating
                  your research report in{" "}
                  <strong>
                    {language}
                  </strong>
                  ...
                </p>

              </div>

            ) : report ? (

              <>

                <div className="report-text">
                  {report}
                </div>


                {/* ================= ACCURACY ================= */}

                {accuracy !== null && (

                  <div className="accuracy-card">

                    <div className="accuracy-icon">
                      🎯
                    </div>


                    <div className="accuracy-content">

                      <h3>
                        Research Reliability Score:
                      </h3>


                      <p>
                        Estimated from the alignment
                        between the generated report
                        and retrieved academic sources.
                      </p>


                      <div className="accuracy-score">
                        {accuracy}%
                      </div>


                      <div className="accuracy-label">
                        {getAccuracyLabel()}
                      </div>

                    </div>

                  </div>

                )}

              </>

            ) : (

              <div className="placeholder">

                <div className="placeholder-icon">
                  🧠
                </div>


                <h3>
                  Ready to Research
                </h3>


                <p>
                  Select a language, enter a
                  research topic on the left,
                  and generate an AI-powered
                  academic research report.
                </p>

              </div>

            )}

          </section>


          {/* ================= TWO COLUMN ================= */}

          <div className="bottom-grid">

            {/* ================= PAPERS ================= */}

            <section
              id="papers"
              className="papers-card"
            >

              <div className="section-heading blue-text">

                <span>▤</span>

                <h2>
                  Research Papers
                </h2>

              </div>


              {papers.length === 0 ? (

                <p className="empty-section">
                  Research papers will appear here.
                </p>

              ) : (

                <div className="papers-list">

                  {papers.map(
                    (paper, index) => (

                      <div
                        className="paper-item"
                        key={index}
                      >

                        <h3>
                          {paper.title}
                        </h3>


                        <p>
                          <strong>
                            Authors:
                          </strong>{" "}

                          {paper.authors?.join(
                            ", "
                          ) || "N/A"}

                        </p>


                        <p>
                          <strong>
                            Published:
                          </strong>{" "}

                          {paper.published ||
                            "N/A"}

                        </p>


                        <p>
                          <strong>
                            Abstract:
                          </strong>{" "}

                          {paper.summary ||
                            "No abstract available."}

                        </p>


                        {paper.pdf_url && (

                          <a
                            href={paper.pdf_url}
                            target="_blank"
                            rel="noreferrer"
                            className="paper-link"
                          >
                            📄 View Paper PDF
                          </a>

                        )}

                      </div>

                    )
                  )}

                </div>

              )}

            </section>


            {/* ================= CITATIONS ================= */}

            <section
              id="citations"
              className="citations-card"
            >

              <div className="section-heading green-text">

                <span>▤</span>

                <h2>
                  APA Citations
                </h2>

              </div>


              {citations.length === 0 ? (

                <p className="empty-section">
                  APA citations will appear here.
                </p>

              ) : (

                <ol className="citation-list">

                  {citations.map(
                    (citation, index) => (

                      <li key={index}>
                        {citation}
                      </li>

                    )
                  )}

                </ol>

              )}

            </section>

          </div>


          {/* ================= ANALYSIS ================= */}

          <section
            id="analysis"
            className="analysis-card"
          >

            <div className="section-heading orange-text">

              <span>⚖</span>

              <h2>
                Contradiction Analysis
              </h2>

            </div>


            {analysis ? (

              <div className="analysis-text">
                {analysis}
              </div>

            ) : (

              <p className="empty-section">
                Contradiction analysis will appear
                after research generation.
              </p>

            )}

          </section>

        </main>

      </div>

    </div>
  );
}

export default Home;