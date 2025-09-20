import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://mobile.handswork.pro/api',
  timeout: 15000,
});
