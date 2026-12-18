import axios, {
  AxiosError,
  AxiosHeaders,
  InternalAxiosRequestConfig,
} from 'axios';
import { authStore } from '../../context/authStore';

interface RefreshResponse {
  token: string;
}

interface RetryAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let refreshPromise: Promise<string | null> | null = null;

export const refreshToken = (): Promise<string | null> => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<RefreshResponse>('/api/refresh', null, { withCredentials: true })
      .then((res) => {
        const token = res.data.token;
        authStore.setAccessToken(token);
        return token;
      })
      .catch(() => {
        authStore.setAccessToken(null);
        return null;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

export const restClient = axios.create({
  withCredentials: true,
});

restClient.interceptors.request.use((config) => {
  const token = authStore.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

restClient.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryAxiosRequestConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    const newToken = await refreshToken();

    if (!newToken) {
      return Promise.reject(error);
    }

    const headers = AxiosHeaders.from(originalRequest.headers);
    headers.set('Authorization', `Bearer ${newToken}`);
    originalRequest.headers = headers;

    return restClient(originalRequest);
  },
);
