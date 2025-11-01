// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8083",
// });

// // Request interceptor to attach token
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default API;
import axios from "axios";

// ✅ Base URL for backend
const API = axios.create({
  baseURL: "http://localhost:8083", // Backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request interceptor to attach token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Token localStorage se
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ Optional: Response interceptor for global error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Axios global error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default API;
