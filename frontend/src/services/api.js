import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const getTrendingTopics = async (country) => {
  const res = await axios.get(`${API_URL}/news/${country}`);
  return res.data;
};
