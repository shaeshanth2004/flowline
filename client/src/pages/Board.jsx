import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios.js";
import Navbar from "../components/Navbar.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskModal from "../components/TaskModal.jsx";

const COLUMNS = [
  { key: "todo", label: "To do" },
  { key: "in-progress", label: "In progress" },
  { key: "done", label: "Done" },
];

export default function Board() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    load();
  }, [id]);

  async function load() {
    setLoading(true);
    const [projectRes, tasksRes] = await Promise.all([
      api.get(`/projects/${id}`),
      api.get(`/tasks?project=${id}`),
    ]);
    setProject(projectRes.data);
    setTasks(tasksRes.data);
    setLoading(false);
  }

  async function handleSave(values) {
    if (editingTask) {
      await api.put(`/tasks/${editingTask._id}`, { ...editingTask, ...values });
    } else {
      await api.post("/tasks", { ...values, project: id, status: "todo" });
    }
    setModalOpen(false);
    setEditingTask(null);
    load();
  }

  async function handleDelete(taskId) {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/tasks/${taskId}`);
    load();
  }

  async function handleAdvance(task) {
    const flow = { todo: "in-progress", "in-progress": "done", done: "todo" };
    await api.put(`/tasks/${task._id}`, { ...task, status: flow[task.status] });
    load();
  }

  function openNew() {
    setEditingTask(null);
    setModalOpen(true);
  }

  function openEdit(task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <p className="text-center text-ink/40 text-sm mt-20">Loading board…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <Link to="/" className="text-sm text-ink/50 dark:text-gray-300 hover:text-ink mb-4 inline-block">
          ← All projects
        </Link>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }} />
            <h1 className="font-display font-semibold text-2xl">{project.name}</h1>
          </div>
          <button
            onClick={openNew}
            className="focus-ring px-4 py-2 rounded-full bg-ink text-white dark:bg-amber-500 dark:text-black text-sm font-medium hover:bg-ink/90"
          >
            New task
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {COLUMNS.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);
            return (
              <div key={col.key}>
                <div className="flex items-center justify-between mb-3 px-1">
                  <h2 className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                    {col.label}
                  </h2>
                  <span className="text-xs text-ink/40">{colTasks.length}</span>
                </div>
                <div className="space-y-3 min-h-[4rem]">
                  {colTasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={openEdit}
                      onDelete={handleDelete}
                      onAdvance={handleAdvance}
                    />
                  ))}
                  {colTasks.length === 0 && (
                    <div className="text-xs text-ink/30 dark:text-gray-400 border border-dashed border-ink/15 dark:border-ink/20 rounded-xl py-6 text-center">
                      Nothing here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {modalOpen && (
        <TaskModal
          initial={editingTask}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
