import { useEffect, useState } from "react";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

const COLORS = ["#6366f1", "#e8940f", "#10b981", "#ef4444", "#8b5cf6", "#0ea5e9"];

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    const res = await api.get("/projects");
    setProjects(res.data);
    setLoading(false);
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    const color = COLORS[projects.length % COLORS.length];
    await api.post("/projects", { name, description, color });
    setName("");
    setDescription("");
    setShowForm(false);
    load();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this project and all its tasks?")) return;
    await api.delete(`/projects/${id}`);
    load();
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-semibold text-2xl">Your projects</h1>
            <p className="text-ink/50 text-sm mt-1">
              {projects.length} project{projects.length === 1 ? "" : "s"}
            </p>
          </div>
          <button
            onClick={() => setShowForm((s) => !s)}
            className="focus-ring px-4 py-2 rounded-full bg-ink text-white text-sm font-medium hover:bg-ink/90"
          >
            {showForm ? "Cancel" : "New project"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleCreate}
            className="mb-8 bg-white dark:bg-gray-800 border border-ink/10 dark:border-ink/20 rounded-2xl p-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
          >
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Project name"
              className="focus-ring rounded-lg border border-ink/15 px-3 py-2 text-sm"
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (optional)"
              className="focus-ring rounded-lg border border-ink/15 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="focus-ring px-4 py-2 rounded-lg bg-amber-500 text-white text-sm font-medium hover:bg-amber-600"
            >
              Create
            </button>
          </form>
        )}

        {loading ? (
          <p className="text-ink/40 text-sm">Loading projects…</p>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-ink/15 dark:border-ink/20">
            <p className="font-display text-lg mb-1">No projects yet</p>
            <p className="text-ink/50 text-sm">Create your first project to start tracking tasks.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p._id} project={p} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
