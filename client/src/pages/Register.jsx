import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-3 h-3 rounded-full bg-amber-500 inline-block mb-3" />
          <h1 className="font-display font-semibold text-2xl">Create your workspace</h1>
          <p className="text-ink/50 text-sm mt-1">Start organizing projects in seconds</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 bg-white border border-ink/10 rounded-2xl p-6">
          <div>
              <label className="block text-xs font-medium text-ink/60 dark:text-gray-300 mb-1">Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
                className="focus-ring w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
              placeholder="Ada Lovelace"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink/60 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="focus-ring w-full rounded-lg border border-ink/15 px-3 py-2 text-sm"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink/60 mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="focus-ring w-full rounded-lg border border-ink/15 px-3 py-2 text-sm"
              placeholder="At least 6 characters"
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
              className="focus-ring w-full py-2.5 rounded-full bg-ink text-white dark:bg-amber-500 dark:text-black text-sm font-medium hover:bg-ink/90 disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p className="text-center text-sm text-ink/50 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-ink font-medium hover:text-amber-600">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
