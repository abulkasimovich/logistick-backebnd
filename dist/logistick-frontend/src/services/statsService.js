"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customersService = exports.dispatchersService = exports.driversService = exports.statsService = void 0;
const api_1 = require("./api");
exports.statsService = {
    getOverview: (period = '12M') => api_1.api.get('/stats/overview', { params: { period } }).then(r => r.data),
    getMonthly: (period = '12M') => api_1.api.get('/stats/monthly', { params: { period } }).then(r => r.data),
    getFinancials: (period = '12M') => api_1.api.get('/stats/financials', { params: { period } }).then(r => r.data),
};
exports.driversService = {
    getAll: (sort = 'revenue', order = 'desc') => api_1.api.get('/drivers', { params: { sort, order } }).then(r => r.data),
    getMetrics: () => api_1.api.get('/drivers/metrics').then(r => r.data),
    create: (data) => api_1.api.post('/drivers', data).then(r => r.data),
    update: (id, data) => api_1.api.put(`/drivers/${id}`, data).then(r => r.data),
    remove: (id) => api_1.api.delete(`/drivers/${id}`).then(r => r.data),
};
exports.dispatchersService = {
    getAll: () => api_1.api.get('/dispatchers').then(r => r.data),
    create: (data) => api_1.api.post('/dispatchers', data).then(r => r.data),
    update: (id, data) => api_1.api.put(`/dispatchers/${id}`, data).then(r => r.data),
    remove: (id) => api_1.api.delete(`/dispatchers/${id}`).then(r => r.data),
};
exports.customersService = {
    getAll: () => api_1.api.get('/customers').then(r => r.data),
    create: (data) => api_1.api.post('/customers', data).then(r => r.data),
    update: (id, data) => api_1.api.put(`/customers/${id}`, data).then(r => r.data),
    remove: (id) => api_1.api.delete(`/customers/${id}`).then(r => r.data),
};
//# sourceMappingURL=statsService.js.map