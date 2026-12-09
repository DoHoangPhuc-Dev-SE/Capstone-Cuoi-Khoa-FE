
import { apiClient } from "@/lib/apiClient";

export const bookingService = {
  createBooking(payload) {
    return apiClient.post("/thue-cong-viec", payload);
  },
};
