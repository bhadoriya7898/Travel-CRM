import axios from "axios";
import store from "../redux/store";
import { logout } from "../redux/features/authSlice";
import { clearActiveCompany } from "../redux/features/companySlice";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const auth = JSON.parse(localStorage.getItem("auth"));
    const state = store.getState();
    const activeCompany = state.company?.activeCompany;

    if (auth?.token) {
      config.headers.Authorization = `Bearer ${auth.token}`;
    }

    if (activeCompany) {
      config.headers["x-company-id"] = activeCompany;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 498) {
      store.dispatch(logout());
      store.dispatch(clearActiveCompany());
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default axiosInstance;
