"use client";
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { getAccessToken, setAccessToken, clearTokens } from "./authStorage";
import toast from "react-hot-toast";

/* =====================
   TYPES
===================== */

interface FailedRequest {
  resolve: (token: string) => void;
  reject: (error: AxiosError) => void;
}

interface RefreshTokenResponse {
  accessToken: string;
}

/* =====================
   AXIOS INSTANCE
===================== */

const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 15000,
  withCredentials: true, // important for cookies
  headers: {
    "Content-Type": "application/json",
  },
});

/* =====================
   REQUEST INTERCEPTOR
===================== */

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    const token = getAccessToken();

    if (token) {
      // ✅ EXISTING (do not remove)
      config.headers.Authorization = `Bearer ${token}`;

      // 🔥 MAIN FIX (backend reads this)
      config.headers["x-access-token"] = token;
    }

    return config;
  },
);

/* =====================
   RESPONSE INTERCEPTOR
===================== */

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const processQueue = (error: AxiosError | null, token: string | null): void => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise<AxiosResponse>((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                originalRequest.headers["x-access-token"] = token;
              }
              resolve(api(originalRequest));
            },
            reject,
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await axios.post<RefreshTokenResponse>(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/refresh-token`,
          {},
          { withCredentials: true },
        );

        const newToken = response.data.accessToken;
        setAccessToken(newToken);

        processQueue(null, newToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          originalRequest.headers["x-access-token"] = newToken;
        }

        return api(originalRequest);
      } catch (refreshError) {
        const axiosError = refreshError as AxiosError;
        processQueue(axiosError, null);
        clearTokens();
        window.location.href = "/login";
        return Promise.reject(axiosError);
      } finally {
        isRefreshing = false;
      }
    }

    toast.error(
      (error.response?.data as { message?: string })?.message ||
        "Something went wrong",
    );

    return Promise.reject(error);
  },
);

export default api;
