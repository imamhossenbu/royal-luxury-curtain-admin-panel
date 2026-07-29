// import axios from "axios";
// import Cookies from "js-cookie";

// const api = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL,
//   headers: { "Content-Type": "application/json" },
//   timeout: 15000,
// });

// // Request: Token attach
// api.interceptors.request.use((config) => {
//   const token =
//     Cookies.get("admin_token") || localStorage.getItem("admin_token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Response: 401 handle
// api.interceptors.response.use(
//   (res) => res,
//   (err) => {
//     const isAuthRoute =
//       err.config?.url?.includes("/auth/login") ||
//       err.config?.url?.includes("/auth/forgot-password") ||
//       err.config?.url?.includes("/auth/reset-password");

//     if (err.response?.status === 401 && !isAuthRoute) {
//       Cookies.remove("admin_token");
//       localStorage.removeItem("admin_token");
//       localStorage.removeItem("admin");
//       if (typeof window !== "undefined") {
//         window.location.href = "/login";
//       }
//     }
//     return Promise.reject(err);
//   },
// );

// export default api;

import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  // NO default Content-Type here — let axios/browser decide per request
});

api.interceptors.request.use((config) => {
  const token =
    Cookies.get("admin_token") || localStorage.getItem("admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // CRITICAL: FormData er jonno Content-Type delete korte hbe
  // Browser nije boundary set korbe
  if (config.data instanceof FormData) {
    delete (config.headers as Record<string, unknown>)["Content-Type"];
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      Cookies.remove("admin_token");
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin");
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  },
);

export default api;
