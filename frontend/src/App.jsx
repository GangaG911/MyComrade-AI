
import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";

function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [mode, setMode] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  // Restore login after browser refresh
  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("mycomrade-user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // LOGIN AND REGISTER
  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    const userData =
        mode === "register"
            ? { name, email, password }
            : { email, password };

    const endpoint =
        mode === "register" ? "register" : "login";

    try {
      const response = await fetch(
          `https://mycomrade-ai-1.onrender.com/api/users/${endpoint}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
          }
      );

      const responseText = await response.text();

      let result;

      try {
        result = responseText
            ? JSON.parse(responseText)
            : {};
      } catch {
        result = responseText;
      }

      if (!response.ok) {
        throw new Error(
            typeof result === "string"
                ? result
                : "Something went wrong. Please try again."
        );
      }

      setIsError(false);

      if (mode === "register") {
        setMessage(
            "Account created successfully! Please log in."
        );

        setMode("login");
        setName("");
        setPassword("");
      } else {
        const user = {
          name:
              typeof result === "object"
                  ? result?.name || email
                  : email,

          email:
              typeof result === "object"
                  ? result?.email || email
                  : email,
        };

        // Save user information locally
        localStorage.setItem(
            "mycomrade-user",
            JSON.stringify(user)
        );

        setLoggedInUser(user);
        setPassword("");
        setShowAuth(false);
        setMessage("");
      }
    } catch (error) {
      setIsError(true);

      setMessage(
          error.message === "Failed to fetch"
              ? "Cannot connect to MyComrade server. Please check that the backend is running."
              : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  // CHANGE LOGIN / REGISTER
  const changeMode = (newMode) => {
    setMode(newMode);
    setMessage("");
    setPassword("");
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("mycomrade-user");

    setLoggedInUser(null);
    setShowAuth(false);
    setMode("login");

    setName("");
    setEmail("");
    setPassword("");

    setMessage("");
    setIsError(false);
  };

  // DASHBOARD
  if (loggedInUser) {
    return (
        <Dashboard
            userName={loggedInUser.name}
            userEmail={loggedInUser.email}
            onLogout={handleLogout}
        />
    );
  }

  // WELCOME LANDING PAGE
  if (!showAuth) {
    return (
        <div className="app-shell home-page">
          <header className="topbar">
            <div className="brand">
              <span className="brand-icon">♡</span>
              <span>MyComrade</span>
            </div>

            <div className="home-nav">
                        <span className="top-note">
                            Your safe space, always.
                        </span>

              <button
                  className="home-login-button"
                  onClick={() => {
                    setMode("login");
                    setShowAuth(true);
                  }}
              >
                Login
              </button>
            </div>
          </header>

          <main className="home-main">
            <section className="home-hero">
              <div className="home-hero-content">
                            <span className="home-eyebrow">
                                <span className="eyebrow-dot"></span>
                                A LITTLE SPACE JUST FOR YOU
                            </span>

                <h1>
                  Your feelings
                  <br />
                  deserve a <span>safe space.</span>
                </h1>

                <p className="home-description">
                  Some days are easy. Some days are not.
                  Whatever today feels like, you don't have
                  to keep everything to yourself. Take a breath,
                  talk it out, and find your little moments of calm.
                </p>

                <div className="home-actions">
                  <button
                      className="home-start-button"
                      onClick={() => {
                        setMode("register");
                        setShowAuth(true);
                      }}
                  >
                    Get Started <span>→</span>
                  </button>

                  <span className="home-action-note">
                                    Your journey starts with one small step.
                                </span>
                </div>

                <div className="home-trust-note">
                  <span>♡</span>
                  A gentle space to be yourself.
                </div>
              </div>

              <div className="home-visual">
                <div className="home-orbit orbit-one"></div>
                <div className="home-orbit orbit-two"></div>

                <div className="home-plant">🌿</div>

                <div className="home-message-card">
                  <span className="home-card-heart">♡</span>

                  <p className="home-card-label">
                    A NOTE FOR YOU
                  </p>

                  <h2>
                    You are allowed
                    <br />
                    to take it slow.
                  </h2>

                  <p className="home-card-text">
                    One breath. One moment. One step at a time.
                  </p>
                </div>

                <div className="floating-note note-top">
                  <span>✧</span> You matter.
                </div>

                <div className="floating-note note-bottom">
                  <span>☁</span> Breathe. You're here.
                </div>
              </div>
            </section>

            <section className="home-features">
              <div className="home-section-heading">
                <span>MADE FOR YOUR WELL-BEING</span>

                <h2>
                  A little support, whenever you need it.
                </h2>

                <p>
                  Explore simple ways to understand your feelings
                  and take care of yourself.
                </p>
              </div>

              <div className="home-feature-grid">
                <article className="home-feature-card">
                  <span className="home-feature-icon">💬</span>
                  <h3>AI Companion</h3>
                  <p>
                    Share what's on your mind in a supportive
                    conversation.
                  </p>
                </article>

                <article className="home-feature-card">
                  <span className="home-feature-icon">💗</span>
                  <h3>Mood Tracker</h3>
                  <p>
                    Check in with yourself and understand
                    your emotions.
                  </p>
                </article>

                <article className="home-feature-card">
                  <span className="home-feature-icon">📖</span>
                  <h3>Personal Journal</h3>
                  <p>
                    Write down your thoughts and give your
                    feelings some space.
                  </p>
                </article>

                <article className="home-feature-card">
                  <span className="home-feature-icon">🌱</span>
                  <h3>Relax & Breathe</h3>
                  <p>
                    Slow down with simple breathing
                    and relaxation activities.
                  </p>
                </article>
              </div>
            </section>

            <section className="home-bottom-quote">
              <span>“</span>

              <p>
                You don't need to have everything figured out.
                Just give yourself permission to begin.
              </p>

              <span className="quote-heart">♡</span>
            </section>
          </main>

          <footer className="page-footer">
            Made with care ♡ MyComrade AI
          </footer>
        </div>
    );
  }

  // LOGIN AND REGISTRATION PAGE
  return (
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-icon">♡</span>
            <span>MyComrade</span>
          </div>

          <button
              className="home-login-button"
              onClick={() => setShowAuth(false)}
          >
            ← Home
          </button>
        </header>

        <main className="main-layout">
          <section className="intro-panel">
                    <span className="intro-label">
                        A LITTLE SPACE FOR YOU
                    </span>

            <h1>
              You don't have to figure
              <br />
              it all out <span>alone.</span>
            </h1>

            <p className="intro-description">
              Life gets overwhelming sometimes. Take a breath,
              share what's on your mind, and give yourself a
              moment to feel heard.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <span>♡</span>
                <p>A space to express yourself</p>
              </div>

              <div className="feature-item">
                <span>☁</span>
                <p>Little moments of calm</p>
              </div>

              <div className="feature-item">
                <span>✧</span>
                <p>One step at a time</p>
              </div>
            </div>

            <p className="intro-quote">
              "You matter. Even on the difficult days."
            </p>
          </section>

          <section className="auth-card">
            <div className="auth-heading">
              <span className="auth-icon">✿</span>

              <p className="auth-eyebrow">
                {mode === "login"
                    ? "WELCOME BACK"
                    : "A NEW BEGINNING"}
              </p>

              <h2>
                {mode === "login"
                    ? "Hello again!"
                    : "Join MyComrade"}
              </h2>

              <p>
                {mode === "login"
                    ? "We're glad you're here."
                    : "Let's create your safe space."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                  type="button"
                  className={mode === "login" ? "active" : ""}
                  onClick={() => changeMode("login")}
              >
                Login
              </button>

              <button
                  type="button"
                  className={mode === "register" ? "active" : ""}
                  onClick={() => changeMode("register")}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {mode === "register" && (
                  <div className="form-group">
                    <label htmlFor="name">
                      Your name
                    </label>

                    <input
                        id="name"
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        required
                    />
                  </div>
              )}

              <div className="form-group">
                <label htmlFor="email">
                  Email address
                </label>

                <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">
                  Password
                </label>

                <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    required
                    minLength={6}
                />
              </div>

              {message && (
                  <div
                      className={`message ${
                          isError ? "error" : "success"
                      }`}
                      role="status"
                  >
                    {message}
                  </div>
              )}

              <button
                  type="submit"
                  className="submit-button"
                  disabled={loading}
              >
                {loading
                    ? "Please wait..."
                    : mode === "login"
                        ? "Login to MyComrade →"
                        : "Create My Account →"}
              </button>
            </form>

            <p className="auth-footer">
              {mode === "login"
                  ? "New here? "
                  : "Already have an account? "}

              <button
                  type="button"
                  onClick={() =>
                      changeMode(
                          mode === "login"
                              ? "register"
                              : "login"
                      )
                  }
              >
                {mode === "login"
                    ? "Create an account"
                    : "Login"}
              </button>
            </p>

            <p className="privacy-note">
              Your feelings deserve care. MyComrade offers
              emotional wellness support, not professional
              mental health treatment.
            </p>
          </section>
        </main>

        <footer className="page-footer">
          Made with care ♡ MyComrade AI
        </footer>
      </div>
  );
}

export default App;
