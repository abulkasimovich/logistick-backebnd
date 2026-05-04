"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useUiStore = void 0;
const zustand_1 = require("zustand");
exports.useUiStore = (0, zustand_1.create)()(set => ({
    sidebarCollapsed: false,
    period: '12M',
    notifications: [],
    toggleSidebar: () => set(s => ({ sidebarCollapsed: !s.sidebarCollapsed })),
    setPeriod: period => set({ period }),
    addNotification: n => set(s => ({
        notifications: [
            { ...n, id: Math.random().toString(36).slice(2), at: new Date() },
            ...s.notifications.slice(0, 19),
        ],
    })),
    clearNotifications: () => set({ notifications: [] }),
}));
//# sourceMappingURL=uiStore.js.map