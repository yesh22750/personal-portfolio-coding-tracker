import api from "./api";
export const getOverview = async () =>
  (await api.get("/dashboard/overview")).data;
