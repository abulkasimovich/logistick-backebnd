"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadsService = void 0;
const api_1 = require("./api");
exports.loadsService = {
    getAll: (params) => api_1.api.get('/loads', { params }).then(r => r.data),
    getOne: (id) => api_1.api.get(`/loads/${id}`).then(r => r.data),
    create: (data) => api_1.api.post('/loads', data).then(r => r.data),
    update: (id, data) => api_1.api.put(`/loads/${id}`, data).then(r => r.data),
    updateStatus: (id, status) => api_1.api.patch(`/loads/${id}/status`, { status }).then(r => r.data),
    remove: (id) => api_1.api.delete(`/loads/${id}`).then(r => r.data),
};
//# sourceMappingURL=loadsService.js.map