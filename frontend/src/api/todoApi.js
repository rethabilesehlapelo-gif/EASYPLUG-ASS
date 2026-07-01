import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/todos";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getTodos = () => api.get("/");
export const getTodo = (id) => api.get(`/${id}`);
export const createTodo = (data) => api.post("/", data);
export const updateTodo = (id, data) => api.patch(`/${id}`, data);
export const deleteTodo = (id) => api.delete(`/${id}`);

export default api;
