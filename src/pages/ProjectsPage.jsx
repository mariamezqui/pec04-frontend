import { useEffect, useState } from "react";
import { getProjects, createProject, deleteProject } from "../services/api";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    getProjects()
      .then((data) => setProjects(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (data) => {
    setSaving(true);
    setFormError(null);
    try {
      // El backend exige un id numérico único: máximo actual + 1
      const nextId = projects.reduce((max, p) => Math.max(max, p.id), 0) + 1;
      const created = await createProject({ ...data, id: nextId });
      setProjects((prev) => [...prev, created]);
      return true;
    } catch (err) {
      setFormError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este proyecto?")) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <section className="lg:col-span-2">
        <h2 className="mb-4 text-xl font-bold">Proyectos</h2>

        {loading && <p className="text-gray-500">Cargando...</p>}
        {error && <p className="text-red-600">Error: {error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="text-gray-500">No hay proyectos todavía.</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>

      <aside>
        <ProjectForm onSubmit={handleCreate} saving={saving} error={formError} />
      </aside>
    </div>
  );
}

export default ProjectsPage;