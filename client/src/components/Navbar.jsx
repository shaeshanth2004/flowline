import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("flowline_theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("flowline_theme", next ? "dark" : "light");
  }

  return (
    <header className="border-b border-ink/10 dark:border-ink/20 bg-[#f6f4ef]/90 dark:bg-[#0f1724]/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg tracking-tight">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
          Flowline
        </Link>
        {user && (
          <div className="flex items-center gap-4 text-sm">
            <button
              onClick={toggleDark}
              className="focus-ring p-2 rounded-md hover:bg-ink/05 dark:hover:bg-white/5 transition"
              aria-label="Toggle theme"
            >
              {dark ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 fill-current text-yellow-300">
                  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 fill-current text-ink">
                  <path d="M6.76 4.84l-1.8-1.79L3.17 4.84l1.79 1.79 1.8-1.79zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zm7.03-1.23l1.8 1.79 1.79-1.79-1.79-1.79-1.8 1.79zM20 11v2h3v-2h-3zM4.24 19.16l1.8-1.79-1.79-1.79-1.8 1.79 1.79 1.79zM12 5a7 7 0 100 14 7 7 0 000-14z" />
                </svg>
              )}
            </button>
            <span className="text-ink/60 dark:text-gray-300">{user.name}</span>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="focus-ring px-3 py-1.5 rounded-full border border-ink/15 dark:border-white/10 hover:border-ink/30 transition"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
