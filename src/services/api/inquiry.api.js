import { apiClient } from "./client";

export const inquiryApi = {
  submit(formData) {
    return apiClient("/api/inquiries", { method: "POST", body: formData });
  },
  list() {
    return apiClient("/api/inquiries");
  },
  reply(id, reply) {
    return apiClient(`/api/inquiries/${id}/reply`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply }),
    });
  },
};
