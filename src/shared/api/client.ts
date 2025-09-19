import axios, { AxiosError } from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://mobile.handswork.pro/api',
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  // You can attach headers or params here
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Centralized error normalization/logging
    return Promise.reject(error);
  },
);
