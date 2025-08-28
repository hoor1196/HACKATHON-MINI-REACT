import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // json-server
});

export default {
  get: async (url) => {
    const res = await api.get(url);
    return res.data;
  },
  post: async (url, data) => {
    const res = await api.post(url, data);
    return res.data;
  },
  put: async (url, data) => {
    const res = await api.put(url, data);
    return res.data;
  },
  delete: async (url) => {
    const res = await api.delete(url);
    return res.data;
  },
};
