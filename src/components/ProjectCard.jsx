function ProjectCard({ project, onDelete }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <span className="text-xs font-semibold uppercase text-indigo-600">
        {project.category}
      </span>
      <h3 className="mt-1 text-lg font-bold text-gray-900">{project.title}</h3>
      <p className="mt-2 text-sm text-gray-600">{project.description}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags?.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
          >
            #{tag}
          </span>
        ))}
      </div>

      {onDelete && (
        <button
          onClick={() => onDelete(project._id)}
          className="mt-4 text-sm font-medium text-red-600 hover:underline"
        >
          Eliminar
        </button>
      )}
    </article>
  );
}

export default ProjectCard;