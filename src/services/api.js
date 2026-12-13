const API_URL = import.meta.env.VITE_API_URL;


async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Error en la petición");
  }
  return result.data;
}

export const getProjects = () => request("/projects");

export const createProject = (project) =>
  request("/projects", { method: "POST", body: JSON.stringify(project) });

export const updateProject = (id, project) =>
  request(`/projects/${id}`, { method: "PUT", body: JSON.stringify(project) });

export const deleteProject = (id) =>
  request(`/projects/${id}`, { method: "DELETE" });