import api from "./api";
export const getProblems = async () => (await api.get("/coding/problems")).data;
export const createProblem = async (data) =>
  (await api.post("/coding/problems", data)).data;
export const updateProblem = async (id, data) =>
  (await api.put(`/coding/problems/${id}`, data)).data;
export const removeProblem = async (id) =>
  (await api.delete(`/coding/problems/${id}`)).data;
export const getCodingAnalytics = async () =>
  (await api.get("/coding/analytics")).data;
