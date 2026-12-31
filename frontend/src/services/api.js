import axios from "axios";

let API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1').replace(/\/+$/, '');

// Ensure it points to v1 even if Vercel dashboard still has the old URL
if (API_URL.endsWith('/api')) {
  API_URL = API_URL + '/v1';
} else if (API_URL === 'https://skillaura-api.onrender.com') {
  API_URL = 'https://skillaura-api.onrender.com/api/v1';
}

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Invalid login credentials are not an expired authenticated session.
    const isPublicAuth = /\/auth\/(login|register|google-login|refresh)\/?(?:\?|$)/.test(originalRequest?.url || '');
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !isPublicAuth && localStorage.getItem('token')) {
      originalRequest._retry = true;
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({resolve, reject});
        }).then(token => {
          originalRequest.headers['Authorization'] = 'Bearer ' + token;
          return api(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      isRefreshing = true;

      const refreshToken = localStorage.getItem('refresh_token');
      try {
        if (!refreshToken) throw new Error("No refresh token");

        const response = await axios.post(`${api.defaults.baseURL}/auth/refresh`, null, {
          headers: {
            'Authorization': `Bearer ${refreshToken}`
          },
          timeout: 15000
        });

        const responseData = response.data.data || response.data;
        const newToken = responseData.access_token;
        if (typeof newToken !== 'string' || !newToken) throw new Error('Missing access token');
        if (localStorage.getItem('refresh_token') !== refreshToken) throw new Error('Session changed during refresh');
        localStorage.setItem('token', newToken);
        originalRequest.headers['Authorization'] = 'Bearer ' + newToken;
        
        processQueue(null, newToken);
        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        if (localStorage.getItem("refresh_token") === refreshToken) {
          localStorage.removeItem("token");
          localStorage.removeItem("refresh_token");
          localStorage.removeItem("user");
          window.location.href = "/login";
        }
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;