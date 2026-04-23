import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';
import { ApiError, type ApiErrorPayload } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const getCookie = (name: string): string | null => {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[2]) : null;
};

const isUnsafeMethod = (method?: string) => {
  if (!method) return false;
  return ['post', 'put', 'patch', 'delete'].includes(method.toLowerCase());
};

export const requester: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

requester.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (isUnsafeMethod(config.method)) {
    const csrfToken = getCookie('csrftoken');
    if (csrfToken) {
      config.headers.set('X-CSRFToken', csrfToken);
    }
  }
  return config;
});

requester.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorPayload>) => {
    return Promise.reject(
      new ApiError(
        error.message || 'Request error',
        error.response?.status,
        error.response?.data,
      ),
    );
  },
);

export const http = {
  get: async <T>(url: string): Promise<T> => {
    const res = await requester.get<T>(url);
    return res.data;
  },

  post: async <T>(url: string, data?: unknown): Promise<T> => {
    const res = await requester.post<T>(url, data);
    return res.data;
  },

  put: async <T>(url: string, data?: unknown): Promise<T> => {
    const res = await requester.put<T>(url, data);
    return res.data;
  },

  patch: async <T>(url: string, data?: unknown): Promise<T> => {
    const res = await requester.patch<T>(url, data);
    return res.data;
  },

  delete: async <T>(url: string): Promise<T> => {
    const res = await requester.delete<T>(url);
    return res.data;
  },
};
