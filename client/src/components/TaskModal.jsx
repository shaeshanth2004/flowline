import { useState } from "react";

export default function TaskModal({ initial, onClose, onSave }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [priority, setPriority] = useState(initial?.priority || "medium");
  const [dueDate, setDueDate] = useState(initial?.dueDate ? initial.dueDate.slice(0, 10) : "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    setSaving(true);
    try {
      await onSave({ title, description, priority, dueDate: dueDate || null });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-ink/40 backdrop-blur-sm flex items-center justify-center p-4 z-20">
      <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 shadow-xl">
        <h3 className="font-display font-semibold text-lg mb-4">
          {initial ? "Edit task" : "New task"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-ink/60 dark:text-gray-300 mb-1">Title</label>
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="focus-ring w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
              placeholder="e.g. Design landing page"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-ink/60 dark:text-gray-300 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="focus-ring w-full rounded-lg border border-ink/15 px-3 py-2 text-sm resize-none bg-white dark:bg-gray-700 dark:text-gray-100"
              placeholder="Optional details"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-ink/60 dark:text-gray-300 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="focus-ring w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white dark:bg-gray-700 dark:text-gray-100"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink/60 dark:text-gray-300 mb-1">Due date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="focus-ring w-full rounded-lg border border-ink/15 px-3 py-2 text-sm"
              />
            </div>
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="focus-ring px-4 py-2 rounded-full text-sm border border-ink/15 hover:border-ink/30"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="focus-ring px-4 py-2 rounded-full text-sm bg-ink text-white hover:bg-ink/90 disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
