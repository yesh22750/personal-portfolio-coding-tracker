import api from "./api";

export async function sendContactMessage(contactData) {
  const response = await api.post("/contact", contactData);
  return response.data;
}