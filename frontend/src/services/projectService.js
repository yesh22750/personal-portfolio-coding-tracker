import api from "./api";
export const getProjects = async () => (await api.get("/projects")).data;
export const saveProject = async (data, id) =>
  (await (id ? api.put(`/projects/${id}`, data) : api.post("/projects", data)))
    .data;
export const deleteProject = async (id) =>
  (await api.delete(`/projects/${id}`)).data;
