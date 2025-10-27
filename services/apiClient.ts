// services\apiClient.ts
import {
  clearAuth,
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from "@/utils/tokenStorage";
import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";

const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || "http://10.32.111.144:8000/",
  timeout: 15000,
});

// ---- Optional: allow AuthContext to be notified when refresh fails ----
let onLogoutCb: null | (() => Promise<void> | void) = null;
export const setOnLogout = (fn: () => Promise<void> | void) => {
  onLogoutCb = fn;
};

// ---- Attach access token on every request ----
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await getAccessToken();
    console.log("Access Token:", token);
    if (token) {
      config.headers = config.headers ?? {};
      (config.headers as any).Authorization = `Bearer ${token}`;
      console.log("🔹 Attaching token:", token?.slice(0, 10));
    }
    return config;
  }
);

// ---- Refresh logic (single-flight) ----
let isRefreshing = false;
let pendingQueue: Array<(token: string | null) => void> = [];

const processQueue = (token: string | null) => {
  pendingQueue.forEach((cb) => cb(token));
  pendingQueue = [];
};

const refreshTokens = async (): Promise<string> => {
  const refresh = await getRefreshToken();
  console.log("Refresh Token:", refresh);
  if (!refresh) throw new Error("No refresh token");

  // Use a bare axios to avoid interceptor recursion
const base =
  process.env.EXPO_PUBLIC_API_URL || "http://10.32.111.144:8000/";
  const res = await axios.post(
    `${base}auth/token/refresh/`,
    { refresh },
    { timeout: 10000 }
  );
  const newAccess = res.data.access as string;
  const newRefresh = res.data.refresh ?? refresh; // some backends return only access
  await saveTokens(newAccess, newRefresh);
  return newAccess;
};

apiClient.interceptors.response.use(
  (resp) => resp,
  async (error: AxiosError) => {
    const original = error.config as any;
    const status = error.response?.status;

    // No response from server (network, DNS, timeout, server down)
    if (!error.response) {
      console.error("❌ Network/Server error:", error.code, error.message);

      // Optionally handle specific codes
      if (error.code === "ECONNABORTED") {
        // request timeout
        return Promise.reject(
          new Error("Request timed out. Please try again.")
        );
      }
      if (error.code === "ERR_NETWORK") {
        return Promise.reject(
          new Error("Cannot reach server. Check your connection.")
        );
      }

      return Promise.reject(
        new Error("Server is unreachable. Please try again later.")
      );
    }

    // Only try refresh on 401 for requests that haven't been retried yet
    if (status === 401 && !original?.skipAuthRefresh && !original?._retry) {
      if (isRefreshing) {
        // queue the request until refresh completes
        return new Promise((resolve, reject) => {
          pendingQueue.push(async (token) => {
            if (!token) return reject(error);
            try {
              original.headers = original.headers ?? {};
              original.headers.Authorization = `Bearer ${token}`;
              original._retry = true;
              const res = await apiClient.request(original);
              console.log("🔹 Request successful:", res);
              resolve(res);
            } catch (e) {
              console.error("🔹 Request failed:", e);
              reject(e);
            }
          });
        });
      }

      original._retry = true;
      isRefreshing = true;

      try {
        const newAccess = await refreshTokens();
        processQueue(newAccess);
        isRefreshing = false;

        original.headers = original.headers ?? {};
        original.headers.Authorization = `Bearer ${newAccess}`;
        console.warn("🔸 Received 401 for", original.url);
        return apiClient.request(original);
      } catch (refreshErr) {
        isRefreshing = false;
        processQueue(null);

        // final fallback → clear and notify app
        await clearAuth();
        if (onLogoutCb) await onLogoutCb();

        return Promise.reject(refreshErr);
      }
    }

    // 🚨 Case 3: Other HTTP errors (backend responded with message)
    const backendMsg =
      (error.response.data as any)?.error ||
      (error.response.data as any)?.detail ||
      `Error ${status}`;

    return Promise.reject(new Error(backendMsg));
  }
);

export default apiClient;
