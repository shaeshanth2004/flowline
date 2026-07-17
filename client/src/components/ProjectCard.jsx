import { Link } from "react-router-dom";

export default function ProjectCard({ project, onDelete }) {
  const pct = project.taskCount ? Math.round((project.doneCount / project.taskCount) * 100) : 0;

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-2xl border border-ink/10 dark:border-ink/20 p-5 hover:border-ink/20 hover:shadow-sm transition">
      <Link to={`/projects/${project._id}`} className="block">
        <div className="flex items-start justify-between mb-3">
          <span
            className="w-3 h-3 rounded-full mt-1.5"
            style={{ backgroundColor: project.color }}
          />
        </div>
        <h3 className="font-display font-semibold text-lg mb-1 pr-6">{project.name}</h3>
        <p className="text-sm text-ink/50 dark:text-gray-300 mb-4 line-clamp-2 min-h-[2.5rem]">
          {project.description || "No description yet."}
        </p>
        <div className="flex items-center justify-between text-xs text-ink/50 mb-1.5">
          <span>{project.taskCount} task{project.taskCount === 1 ? "" : "s"}</span>
          <span>{pct}% done</span>
        </div>
        <div className="h-1.5 rounded-full bg-ink/10 dark:bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
      </Link>
      <button
        onClick={() => onDelete(project._id)}
        className="focus-ring absolute top-4 right-4 opacity-0 group-hover:opacity-100 text-ink/30 dark:text-gray-400 hover:text-red-500 transition text-xs"
        aria-label={`Delete ${project.name}`}
      >
        Delete
      </button>
    </div>
  );
}
