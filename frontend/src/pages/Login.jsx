import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

import heroImage from "../assets/hero.png";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const login = async () => {
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("username", response.data.username);

      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }

      alert("Login Successful!");

      navigate("/home");
    } catch (err) {
      console.error("LOGIN ERROR:", err);

      if (err.response) {
        alert(
          err.response.data?.detail ||
            "Invalid email or password."
        );
      } else {
        alert("Unable to connect to the backend.");
      }
    }
  };

  return (
    <div className="login-page">

      {/* ================= HEADER ================= */}

      <header className="login-header">

        <div className="login-brand">

          {/* YOUR BRAIN LOGO - KEPT AS SVG */}

          <div className="login-brand-icon">
            <svg
              viewBox="0 0 64 64"
              xmlns="http://www.w3.org/2000/svg"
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
            </svg>
          </div>

          <span>
            ResearchMind <b>AI</b>
          </span>

        </div>

      </header>


      {/* ================= MAIN ================= */}

      <main className="login-main">

        {/* ================= LEFT SECTION ================= */}

        <section className="login-intro">

          <div className="login-badge">
            ✦ AI-Powered Research Assistant
          </div>

          <h1>
            Smarter <strong>Research.</strong>
            <br />
            <span>Better</span> Insights.
          </h1>

          <p>
            Your all-in-one AI research companion for faster
            discovery, accurate citations, and intelligent
            academic insights.
          </p>


          {/* ================= BRAIN IMAGE ================= */}

          <div className="login-hero">

            <div className="floating-card floating-left">
              <strong>APA</strong>
              <small>Auto Citation</small>
            </div>

            <img
              src={heroImage}
              alt="ResearchMind AI Brain"
              className="hero-brain-image"
            />

            <div className="floating-card floating-right">
              <strong>AI</strong>
              <small>Research Insights</small>
            </div>

          </div>


          {/* ================= FEATURES ================= */}

          <div className="login-features">

            <div className="feature-box">
              <div className="feature-icon purple">
                ✧
              </div>

              <div>
                <strong>APA Citation</strong>
                <p>Auto-generate accurate citations</p>
              </div>
            </div>


            <div className="feature-box">
              <div className="feature-icon blue">
                ▤
              </div>

              <div>
                <strong>Literature Review</strong>
                <p>Smart summaries in seconds</p>
              </div>
            </div>


            <div className="feature-box">
              <div className="feature-icon green">
                ✣
              </div>

              <div>
                <strong>AI Insights</strong>
                <p>Extract key insights using AI</p>
              </div>
            </div>


            <div className="feature-box">
              <div className="feature-icon red">
                ▣
              </div>

              <div>
                <strong>PDF Summarizer</strong>
                <p>Summarize long papers instantly</p>
              </div>
            </div>


            <div className="feature-box">
              <div className="feature-icon cyan">
                ⌕
              </div>

              <div>
                <strong>Semantic Search</strong>
                <p>Find relevant papers intelligently</p>
              </div>
            </div>


            <div className="feature-box">
              <div className="feature-icon orange">
                ✧
              </div>

              <div>
                <strong>AI Assistant</strong>
                <p>24/7 research support</p>
              </div>
            </div>

          </div>

        </section>


        {/* ================= LOGIN CARD ================= */}

        <section className="login-card">

          <div className="login-card-icon">

            <svg
              viewBox="0 0 64 64"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M27 12C20 7 12 12 13 20C7 21 5 28 9 33C5 39 9 47 16 47C17 55 25 58 31 53"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M37 12C44 7 52 12 51 20C57 21 59 28 55 33C59 39 55 47 48 47C47 55 39 58 33 53"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M32 11V53"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />

            </svg>

          </div>


          <h2>Welcome Back!</h2>

          <p className="login-subtitle">
            Continue your AI research journey
          </p>


          {/* EMAIL */}

          <label>Email</label>

          <div className="login-input">

            <span>✉</span>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>


          {/* PASSWORD */}

          <label>Password</label>

          <div className="login-input">

            <span>🔒</span>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? "◉" : "◌"}
            </button>

          </div>


          {/* REMEMBER ME */}

          <div className="login-options">

            <label className="remember-label">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
              />

              <span>Remember Me</span>

            </label>

            <button
              type="button"
              className="forgot-password"
              onClick={() =>
                alert(
                  "Password recovery is not available yet."
                )
              }
            >
              Forgot Password?
            </button>

          </div>


          {/* LOGIN BUTTON */}

          <button
            className="login-button"
            onClick={login}
          >
            Login
            <span>→</span>
          </button>


          {/* CREATE ACCOUNT */}

          <div className="create-account">

            <p>
              Don't have an account?
            </p>

            <Link to="/signup">
              Create Account <span>→</span>
            </Link>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="login-footer">
        © 2026 ResearchMind AI. All rights reserved.
      </footer>

    </div>
  );
}

export default Login;