import { useState } from "react";

const initialState = {
  title: "",
  description: "",
  image: "",
  category: "",
  tags: "",
  userId: 1,
  featured: false,
};

const inputClass =
  "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none";

function ProjectForm({ onSubmit, saving, error }) {
  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSubmit({
      ...form,
      userId: Number(form.userId),
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    if (ok) setForm(initialState);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-bold">Nuevo proyecto</h2>

      <input className={inputClass} name="title" placeholder="Título" value={form.title} onChange={handleChange} required />
      <textarea className={inputClass} name="description" placeholder="Descripción" value={form.description} onChange={handleChange} required />
      <input className={inputClass} name="image" placeholder="Imagen (ej. web.jpg)" value={form.image} onChange={handleChange} required />
      <input className={inputClass} name="category" placeholder="Categoría" value={form.category} onChange={handleChange} required />
      <input className={inputClass} name="tags" placeholder="Etiquetas separadas por comas" value={form.tags} onChange={handleChange} />
      <input className={inputClass} name="userId" type="number" min="1" placeholder="ID de usuario" value={form.userId} onChange={handleChange} required />

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
        Destacado
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {saving ? "Guardando..." : "Crear proyecto"}
      </button>
    </form>
  );
}

export default ProjectForm;