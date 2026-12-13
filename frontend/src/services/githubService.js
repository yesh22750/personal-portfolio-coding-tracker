import api from "./api";
export const getGithubProfile = async () =>
  (await api.get("/github/profile")).data;
export const getGithubRepos = async () => (await api.get("/github/repos")).data;
