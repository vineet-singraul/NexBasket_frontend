// import axios from "axios";
// import { clearAuthSession, getAuthSession } from "../utils/authStorage";

// const BASE_URL =
//   import.meta.env.VITE_API_BASE_URL ||
//   (import.meta.env.PROD
//     ? "https://nexbasket-backend.onrender.com/api"
//     : "http://localhost:8000/api");

// // const axiosInstance = axios.create({
// //   baseURL: BASE_URL,
// //   withCredentials: true,
// //   headers: {
// //     "Content-Type": "application/json",
// //   },
// // });

// const axiosInstance = axios.create({
//   baseURL: BASE_URL,  
//   withCredentials: true,
// })


// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error?.response?.status === 401) {
//       const hadSession = getAuthSession() !== null;
//       clearAuthSession();

//       if (hadSession && window.location.pathname !== "/signin") {
//         window.location.href = "/signin";
//       }
//     }

//     const message =
//       error?.response?.data?.message || error?.message || "Something went wrong";
//     return Promise.reject(
//       Object.assign(new Error(message), { status: error?.response?.status })
//     );
//   }
// );

// export default axiosInstance;










import axios, { AxiosError } from "axios";
import {
  clearAuthSession,
  getAuthSession,
} from "../utils/authStorage";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD
    ? "https://nexbasket-backend.onrender.com/api"
    : "http://localhost:8000/api");

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  timeout: 20000,
  headers: {
    Accept: "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status;

    if (status === 401) {
      const hadSession = getAuthSession() !== null;

      clearAuthSession();

      if (hadSession && window.location.pathname !== "/signin") {
        window.location.href = "/signin";
      }
    }

    let message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

    if (status === 429) {
      message =
        "Server is temporarily rate-limiting requests. Please wait and try again.";
    }

    return Promise.reject(
      Object.assign(new Error(message), { status })
    );
  }
);

export default axiosInstance;
