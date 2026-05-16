import axios, { AxiosError } from 'axios';
import { useAuthStore } from '../stores/authStore';

// 底层 request：只配置 axios 实例、通用拦截器和错误归一化，不写具体业务接口。
export const request = axios.create({
  baseURL: '/api',
  timeout: 8000,
});

request.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

request.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const message = error.response?.data?.message ?? error.message ?? '请求失败，请稍后重试';
    return Promise.reject(new Error(message));
  },
);
