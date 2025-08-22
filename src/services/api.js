// src/services/api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const BASE_URL = 'https://adamix.net/medioambiente';

export const ENDPOINTS = {
  // Autenticación
  register: '/auth/register',
  login: '/auth/login',
  recover: '/auth/recover',
  resetPassword: '/auth/reset',

  // Públicos
  servicios: '/servicios',
  servicioById: (id) => `/servicios/${id}`,
  noticias: '/noticias',
  videos: '/videos',
  areasProtegidas: '/areas_protegidas',
  medidas: '/medidas',
  equipo: '/equipo',
  voluntarios: '/voluntarios',

  // Protegidos (requieren token) – agregados como ejemplo
  // Ajustar si la doc específica tiene esas rutas concretas:
  // usuario: '/usuario',
  // normativa: '/normativas',
  // reportes: '/reportes',
};

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Funciones de acceso

// Auth
export const register = async (payload) => {
  const res = await api.post(ENDPOINTS.register, payload);
  return res.data;
};

export const login = async (email, password) => {
  const res = await api.post(ENDPOINTS.login, { email, password });
  if (res.data && (res.data.token || res.data.access_token)) {
    const token = res.data.token || res.data.access_token;
    await AsyncStorage.setItem('token', token);
  }
  return res.data;
};

export const recoverPassword = async (email) => {
  const res = await api.post(ENDPOINTS.recover, { email });
  return res.data;
};

export const resetPassword = async (payload) => {
  const res = await api.post(ENDPOINTS.resetPassword, payload);
  return res.data;
};

// Públicos
export const getServices = async () => {
  const res = await api.get(ENDPOINTS.servicios);
  return res.data;
};

export const getServiceById = async (id) => {
  const res = await api.get(ENDPOINTS.servicioById(id));
  return res.data;
};

export const getNews = async () => {
  const res = await api.get(ENDPOINTS.noticias);
  return res.data;
};

export const getVideos = async () => {
  const res = await api.get(ENDPOINTS.videos);
  return res.data;
};

export const getAreas = async () => {
  const res = await api.get(ENDPOINTS.areasProtegidas);
  return res.data;
};

export const getMedidas = async () => {
  const res = await api.get(ENDPOINTS.medidas);
  return res.data;
};

export const getEquipo = async () => {
  const res = await api.get(ENDPOINTS.equipo);
  return res.data;
};

export const postVolunteer = async (payload) => {
  const res = await api.post(ENDPOINTS.voluntarios, payload);
  return res.data;
};

// Protegidos — solo si los necesitas más adelante, agregas aquí.
// Ejemplo para reportes protegidos (suponiendo ruta /reportes):
// export const postReporte = async (payload) => {
//   const res = await api.post('/reportes', payload);
//   return res.data;
// };

// Utilitarios
export const logout = async () => {
  await AsyncStorage.removeItem('token');
};

export default api;
