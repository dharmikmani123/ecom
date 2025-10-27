import axios from 'axios';

const api = axios.create({
  baseURL: '/api' // proxy or same-origin; adjust if backend at different host/port
});

export const getCart = async (userId) => {
  const res = await api.get(`/cart/${userId}`);
  return res.data;
};

export const addToCart = async (userId, item) => {
  const res = await api.post(`/cart/${userId}/add`, item);
  return res.data;
};