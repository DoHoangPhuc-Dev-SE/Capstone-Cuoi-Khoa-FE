
import api from "./api";

export const jobService = {
  getAllJobs(params = {}) {
    return api.get("/api/cong-viec", {
      params,
    });
  },
};
