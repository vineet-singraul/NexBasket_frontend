// import type { AxiosRequestConfig } from "axios";
// import axiosInstance from "./axiosInstance";

// export const apiGet = async <T>(
//   url: string,
//   config?: AxiosRequestConfig
// ): Promise<T> => {
//   const response = await axiosInstance.get<T>(url, config);
//   return response.data;
// };

// export const apiPost = async <T, D = unknown>(
//   url: string,
//   data?: D,
//   config?: AxiosRequestConfig
// ): Promise<T> => {
//   const response = await axiosInstance.post<T>(url, data, config);
//   return response.data;
// };

// export const apiPostForm = async <T>(
//   url: string,
//   data: FormData,
//   config?: AxiosRequestConfig
// ): Promise<T> => {
//   const response = await axiosInstance.post<T>(url, data, {
//     ...config,
//     headers: { ...config?.headers, "Content-Type": undefined },
//   });
//   return response.data;
// };

// export const apiPut = async <T, D = unknown>(
//   url: string,
//   data?: D,
//   config?: AxiosRequestConfig
// ): Promise<T> => {
//   const response = await axiosInstance.put<T>(url, data, config);
//   return response.data;
// };

// export const apiPutForm = async <T>(
//   url: string,
//   data: FormData,
//   config?: AxiosRequestConfig
// ): Promise<T> => {
//   const response = await axiosInstance.put<T>(url, data, {
//     ...config,
//     headers: { ...config?.headers, "Content-Type": undefined },
//   });
//   return response.data;
// };

// export const apiDelete = async <T>(
//   url: string,
//   config?: AxiosRequestConfig
// ): Promise<T> => {
//   const response = await axiosInstance.delete<T>(url, config);
//   return response.data;
// };































import type { AxiosRequestConfig } from "axios";
import axiosInstance from "./axiosInstance";

// Store currently running GET requests
const pendingGetRequests = new Map<string, Promise<unknown>>();

const getRequestKey = (
  url: string,
  config?: AxiosRequestConfig
) => {
  return `${url}:${JSON.stringify(config?.params ?? {})}`;
};

// GET API
export const apiGet = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  // Requests with AbortSignal should remain independent
  if (config?.signal) {
    const response = await axiosInstance.get<T>(url, config);
    return response.data;
  }

  const requestKey = getRequestKey(url, config);

  const existingRequest = pendingGetRequests.get(requestKey);

  if (existingRequest) {
    return existingRequest as Promise<T>;
  }

  const request = axiosInstance
    .get<T>(url, config)
    .then((response) => response.data)
    .finally(() => {
      pendingGetRequests.delete(requestKey);
    });

  pendingGetRequests.set(requestKey, request);

  return request as Promise<T>;
};

// POST API
export const apiPost = async <T, D = unknown>(
  url: string,
  data?: D,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response = await axiosInstance.post<T>(url, data, config);
  return response.data;
};

// POST FORM API
export const apiPostForm = async <T>(
  url: string,
  data: FormData,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response = await axiosInstance.post<T>(url, data, {
    ...config,
    headers: {
      ...config?.headers,
      "Content-Type": undefined,
    },
  });

  return response.data;
};

// PUT API
export const apiPut = async <T, D = unknown>(
  url: string,
  data?: D,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response = await axiosInstance.put<T>(url, data, config);
  return response.data;
};

// PUT FORM API
export const apiPutForm = async <T>(
  url: string,
  data: FormData,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response = await axiosInstance.put<T>(url, data, {
    ...config,
    headers: {
      ...config?.headers,
      "Content-Type": undefined,
    },
  });

  return response.data;
};

// DELETE API
export const apiDelete = async <T>(
  url: string,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response = await axiosInstance.delete<T>(url, config);
  return response.data;
};
