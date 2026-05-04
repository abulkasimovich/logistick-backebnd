"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuthStore = void 0;
const zustand_1 = require("zustand");
const middleware_1 = require("zustand/middleware");
exports.useAuthStore = (0, zustand_1.create)()((0, middleware_1.persist)((set, get) => ({
    user: null,
    token: null,
    refreshToken: null,
    login: (user, token, refreshToken) => set({ user, token, refreshToken }),
    logout: () => set({ user: null, token: null, refreshToken: null }),
    hasRole: (...roles) => roles.includes(get().user?.role ?? ''),
}), { name: 'fleet-auth' }));
//# sourceMappingURL=authStore.js.map