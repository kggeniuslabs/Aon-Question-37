import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <main className="app">
      <section className="theme-card">
        <p className="badge">Beginner React Project</p>

        <div className="heading-row">
          <div>
            <h1>Theme Switcher</h1>
            <p className="subtitle">
              Switch between light and dark mode with a clean, modern interface.
            </p>
          </div>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            <span className="toggle-icon">{theme === "light" ? "🌙" : "☀️"}</span>
            <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
          </button>
        </div>

        <div className="preview-box">
          <h2>Hello there 👋</h2>
          <p>
            This demo saves your selected theme, so it stays the same after refresh.
          </p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <h3>Current Theme</h3>
            <p>{theme === "light" ? "Light" : "Dark"}</p>
          </div>

          <div className="info-card">
            <h3>Storage</h3>
            <p>Saved in localStorage</p>
          </div>

          <div className="info-card">
            <h3>Responsive</h3>
            <p>Works on mobile and desktop</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;