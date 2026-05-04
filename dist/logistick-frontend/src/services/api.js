"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
const axios_1 = require("axios");
const authStore_1 = require("../store/authStore");
exports.api = axios_1.default.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    headers: { 'Content-Type': 'application/json' },
});
exports.api.interceptors.request.use(config => {
    const token = authStore_1.useAuthStore.getState().token;
    if (token)
        config.headers.Authorization = `Bearer ${token}`;
    return config;
});
exports.api.interceptors.response.use(res => res, err => {
    if (err.response?.status === 401) {
        authStore_1.useAuthStore.getState().logout();
        window.location.replace('/login');
    }
    return Promise.reject(err);
});
//# sourceMappingURL=api.js.map