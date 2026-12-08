import { configureStore } from "@reduxjs/toolkit";
import {
  authReducer,
  jobsReducer,
  ordersReducer,
  reviewsReducer,
} from "./slices";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    jobs: jobsReducer,
    orders: ordersReducer,
    reviews: reviewsReducer,
  },
});

export default store;