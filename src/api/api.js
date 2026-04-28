import axios from 'axios';

const resolveApiBaseUrl = () => {
  const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

  if (configuredBaseUrl) {
    return configuredBaseUrl.replace(/\/+$/, '');
  }

  if (import.meta.env.DEV) {
    return '/api';
  }

  return '';
};

const API = axios.create({
  baseURL: resolveApiBaseUrl(),
});

export default API;