import axios from "axios";

const API_BASE_URL = "https://fakestoreapi.com/products";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

// API Endpoints
export const productsAPI = {
  getAll: () => apiClient.get("/"),
  getById: (id) => apiClient.get(`/${id}`),
  getCategories: () => apiClient.get("/categories"),
  getByCategory: (category) => apiClient.get(`/category/${category}`),
};

export const authAPI = {
  login: (email, password) => {
    // Mock login
    const token = btoa(`${email}:${password}`);
    return Promise.resolve({ token, user: { email } });
  },
  register: (email, password) => {
    // Mock register
    const token = btoa(`${email}:${password}`);
    return Promise.resolve({ token, user: { email } });
  },
  logout: () => Promise.resolve(),
};
