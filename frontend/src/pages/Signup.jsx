import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Signup.css";
import heroImage from "../assets/hero.png";

function Signup() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const signup = async () => {
    if (!username || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const response = await api.post("/auth/signup", {
        username,
        email,
        password,
      });

      console.log("Success:", response.data);

      alert("Registration Successful!");

      navigate("/");
    } catch (err) {
      console.error("========== SIGNUP ERROR ==========");
      console.error("Full Error:", err);

      if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Response Data:", err.response.data);

        alert(JSON.stringify(err.response.data, null, 2));
      } else if (err.request) {
        console.log("Request:", err.request);
        alert("No response received from the backend.");
      } else {
        console.log("Error Message:", err.message);
        alert(err.message);
      }

      console.error("==================================");
    }
  };

  return (
    <div className="signup-page">

      {/* ================= HEADER ================= */}

      <header className="signup-header">

        <div className="signup-brand">

          {/* YOUR ORIGINAL LOGO */}

          <div className="signup-brand-icon">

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

      <main className="signup-main">

        {/* ================= LEFT SIDE ================= */}

        <section className="signup-intro">

          <div className="signup-badge">
            ✦ AI-Powered Research Assistant
          </div>


          <h1>
            Start Your
            <br />
            <span>Research Journey.</span>
          </h1>


          <p>
            Create your ResearchMind AI account and unlock
            smarter research, accurate citations, and
            intelligent academic insights.
          </p>


          {/* ================= HERO IMAGE ================= */}

          <div className="signup-illustration">

            {/* APA CARD */}

            <div className="floating-card card-one">

              <strong>APA</strong>

              <small>
                Citations
              </small>

            </div>


            {/* HERO.PNG */}

            <div className="signup-brain">

              <img
                src={heroImage}
                alt="ResearchMind AI"
              />

            </div>


            {/* AI CARD */}

            <div className="floating-card card-two">

              <strong>AI</strong>

              <small>
                Insights
              </small>

            </div>

          </div>


          {/* ================= BENEFITS ================= */}

          <div className="signup-benefits">

            <div>
              <span>✓</span>
              Smart Literature Research
            </div>

            <div>
              <span>✓</span>
              Automatic APA Citations
            </div>

            <div>
              <span>✓</span>
              AI-Powered Research Reports
            </div>

            <div>
              <span>✓</span>
              Research Reliability Analysis
            </div>

          </div>

        </section>


        {/* ================= SIGNUP CARD ================= */}

        <section className="signup-card">


          {/* LOGO INSIDE CARD */}

          <div className="signup-card-icon">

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


          <h2>
            Create Your Account
          </h2>


          <p className="signup-subtitle">
            Join ResearchMind AI and start researching smarter
          </p>


          {/* ================= USERNAME ================= */}

          <label>
            Username
          </label>

          <div className="signup-input">

            <span>👤</span>

            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />

          </div>


          {/* ================= EMAIL ================= */}

          <label>
            Email
          </label>

          <div className="signup-input">

            <span>✉</span>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>


          {/* ================= PASSWORD ================= */}

          <label>
            Password
          </label>

          <div className="signup-input">

            <span>🔒</span>

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Create a password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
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


          <p className="password-note">
            Use a strong password to keep your account secure.
          </p>


          {/* ================= CREATE ACCOUNT ================= */}

          <button
            className="create-account-button"
            onClick={signup}
          >
            Create Account

            <span>
              →
            </span>

          </button>


          {/* ================= LOGIN ================= */}

          <div className="already-account">

            <span>
              Already have an account?
            </span>

            <Link to="/">
              Login →
            </Link>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer className="signup-footer">
        © 2026 ResearchMind AI. All rights reserved.
      </footer>

    </div>
  );
}

export default Signup;