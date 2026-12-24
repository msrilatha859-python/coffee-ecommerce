
import axios from "axios";

const API_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000/api/";

const api = axios.create({
    baseURL: API_URL,
});

// Attach access token to protected API requests
api.interceptors.request.use(
    (config) => {
        const isPublicProducts =
            config.url?.includes("products/") &&
            config.method?.toLowerCase() === "get";

        if (isPublicProducts) {
            return config;
        }

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Automatically refresh expired access tokens
api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("login/") &&
            !originalRequest.url?.includes("token/refresh/") &&
            !(
                originalRequest.url?.includes("products/") &&
                originalRequest.method?.toLowerCase() === "get"
            )
        ) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem("refreshToken");

            if (!refreshToken) {
                localStorage.removeItem("token");
                window.location.href = "/signin";
                return Promise.reject(error);
            }

            try {
                const response = await axios.post(
                    `${API_URL}token/refresh/`,
                    {
                        refresh: refreshToken,
                    }
                );

                const newAccessToken = response.data.access;

                localStorage.setItem("token", newAccessToken);

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return api(originalRequest);

            } catch (refreshError) {
                localStorage.removeItem("token");
                localStorage.removeItem("refreshToken");

                window.location.href = "/signin";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
