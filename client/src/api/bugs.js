// src/api/bugs.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const BUG_ENDPOINT = `${API_BASE_URL}/api/bugs`;

export const getBugs = async () => {
  const res = await axios.get(BUG_ENDPOINT);
  return res.data;
};

export const createBug = async (bugData) => {
  const res = await axios.post(BUG_ENDPOINT, bugData);
  return res.data;
};

export const updateBug = async (id, updates) => {
  const res = await axios.put(`${BUG_ENDPOINT}/${id}`, updates);
  return res.data;
};

export const deleteBug = async (id) => {
  const res = await axios.delete(`${BUG_ENDPOINT}/${id}`);
  return res.data;
};
