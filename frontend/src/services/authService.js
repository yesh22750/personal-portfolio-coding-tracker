import api from "./api";

export const login = async (credentials) => {
  const { data } = await api.post("/auth/login", credentials);
  return data;
};

export const me = async () => {
  try {
    const { data } = await api.get("/auth/me");
    return data;
  } catch (error) {
    if (error.response?.status === 401) {
      return { user: null };
    }

    throw error;
  }
};

export const logout = async () => {
  const { data } = await api.post("/auth/logout");
  return data;
};
