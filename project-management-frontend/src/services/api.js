import axios from "axios";

// Update the port if your backend is running on a different one (e.g., 5001)
const BASE_URL = "http://localhost:5000/api";

// The API Key must match your backend .env or middleware setting
const API_KEY = "utpatti-secret-api-key-2024";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": API_KEY,
  },
});

// --- AUTH & USER SERVICES ---

// Get all users (Managers only)
export const getUsers = () => api.get("/users");

// Registration / Create User
export const createUser = (data) => api.post("/users", data);

// Login (Verifies Email & Password)
export const loginUser = (data) => api.post("/users/login", data);

// Profile Updates
export const updateUser = (id, data) => api.put(`/users/${id}`, data);

// Account Deletion
export const deleteUser = (id) => api.delete(`/users/${id}`);


// --- TASK SERVICES ---

// Fetch tasks (Optional filtering by userId for the "My Tasks" section)
export const getTasks = (userId) => {
  const url = userId ? `/tasks?userId=${userId}` : "/tasks";
  return api.get(url);
};

// Task Creation
export const createTask = (data) => api.post("/tasks", data);

// Edit Task Details
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);

// Move Task between SDLC Phases
export const updateTaskStatus = (id, status) => api.patch(`/tasks/${id}/status`, { status });

// Remove Task
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// Retrieve Audit History for a specific task
export const getTaskHistory = (id) => api.get(`/tasks/${id}/history`);


export default api;