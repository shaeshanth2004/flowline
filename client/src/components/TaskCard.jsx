const PRIORITY_STYLES = {
  low: "bg-ink/5 text-ink/50",
  medium: "bg-amber-400/15 text-amber-600",
  high: "bg-red-500/10 text-red-600",
};

const STATUS_FLOW = {
  todo: { next: "in-progress", label: "Start" },
  "in-progress": { next: "done", label: "Complete" },
  done: { next: "todo", label: "Reopen" },
};

export default function TaskCard({ task, onEdit, onDelete, onAdvance }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-ink/10 dark:border-ink/20 p-4 hover:border-ink/20 transition">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-medium text-sm leading-snug text-ink dark:text-gray-100">{task.title}</h4>
        <span className={`shrink-0 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full font-medium ${PRIORITY_STYLES[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      {task.description && (
        <p className="text-xs text-ink/50 dark:text-gray-300 mb-3 line-clamp-2">{task.description}</p>
      )}
      {task.dueDate && (
        <p className="text-[11px] text-ink/40 dark:text-gray-400 mb-3">
          Due {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}
      <div className="flex items-center gap-3 text-xs pt-2 border-t border-ink/5 dark:border-white/5">
        <button onClick={() => onAdvance(task)} className="focus-ring text-amber-600 hover:text-amber-700 font-medium">
          {STATUS_FLOW[task.status].label}
        </button>
        <button onClick={() => onEdit(task)} className="focus-ring text-ink/40 dark:text-gray-300 hover:text-ink/70">
          Edit
        </button>
        <button onClick={() => onDelete(task._id)} className="focus-ring text-ink/40 dark:text-gray-300 hover:text-red-500 ml-auto">
          Delete
        </button>
      </div>
    </div>
  );
}
