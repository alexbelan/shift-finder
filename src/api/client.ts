import axios, { AxiosError } from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://mobile.handswork.pro/api',
  timeout: 15000,
});

apiClient.interceptors.request.use(config => {
  return config;
});

apiClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);
