import { createSlice } from "@reduxjs/toolkit";
import { getStoredUser, getAccessToken } from "@/lib/authStorage";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: getStoredUser(),
    token: getAccessToken(),
    isAuthenticated: Boolean(getAccessToken()),
  },
  reducers: {
    setCredentials(state, action) {
      const { user, token } = action.payload || {};
      if (user !== undefined) state.user = user;
      if (token !== undefined) {
        state.token = token;
        state.isAuthenticated = Boolean(token);
      }
    },
    clearCredentials(state) {
      state.user = null;
      state.token = "";
      state.isAuthenticated = false;
    },
  },
});

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    items: [],
    selectedJob: null,
    statusFilter: "ALL",
    loading: false,
    error: null,
  },
  reducers: {
    setJobs(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    setSelectedJob(state, action) {
      state.selectedJob = action.payload || null;
    },
    setJobFilter(state, action) {
      state.statusFilter = action.payload || "ALL";
    },
    setJobsLoading(state, action) {
      state.loading = Boolean(action.payload);
    },
    setJobsError(state, action) {
      state.error = action.payload || null;
    },
  },
});

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    items: [],
    selectedOrder: null,
    statusFilter: "ALL",
    loading: false,
    error: null,
  },
  reducers: {
    setOrders(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    setSelectedOrder(state, action) {
      state.selectedOrder = action.payload || null;
    },
    setOrderStatusFilter(state, action) {
      state.statusFilter = action.payload || "ALL";
    },
    setOrdersLoading(state, action) {
      state.loading = Boolean(action.payload);
    },
    setOrdersError(state, action) {
      state.error = action.payload || null;
    },
  },
});

const reviewsSlice = createSlice({
  name: "reviews",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    setReviews(state, action) {
      state.items = Array.isArray(action.payload) ? action.payload : [];
    },
    addReview(state, action) {
      if (action.payload) {
        state.items.unshift(action.payload);
      }
    },
    setReviewsLoading(state, action) {
      state.loading = Boolean(action.payload);
    },
    setReviewsError(state, action) {
      state.error = action.payload || null;
    },
  },
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export const {
  setJobs,
  setSelectedJob,
  setJobFilter,
  setJobsLoading,
  setJobsError,
} = jobsSlice.actions;
export const {
  setOrders,
  setSelectedOrder,
  setOrderStatusFilter,
  setOrdersLoading,
  setOrdersError,
} = ordersSlice.actions;
export const {
  setReviews,
  addReview,
  setReviewsLoading,
  setReviewsError,
} = reviewsSlice.actions;

export const authReducer = authSlice.reducer;
export const jobsReducer = jobsSlice.reducer;
export const ordersReducer = ordersSlice.reducer;
export const reviewsReducer = reviewsSlice.reducer;

export default {
  auth: authReducer,
  jobs: jobsReducer,
  orders: ordersReducer,
  reviews: reviewsReducer,
};