import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b border-ink/10 bg-[#f6f4ef]/90 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg tracking-tight">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
          Flowline
        </Link>
        {user && (
          <div className="flex items-center gap-4 text-sm">
            <span className="text-ink/60">{user.name}</span>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="focus-ring px-3 py-1.5 rounded-full border border-ink/15 hover:border-ink/30 transition"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
