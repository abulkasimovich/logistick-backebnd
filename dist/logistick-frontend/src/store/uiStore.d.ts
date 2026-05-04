import type { Period } from '../types';
interface Notification {
    id: string;
    title: string;
    body: string;
    type: 'success' | 'error' | 'info';
    at: Date;
}
interface UiState {
    sidebarCollapsed: boolean;
    period: Period;
    notifications: Notification[];
    toggleSidebar: () => void;
    setPeriod: (p: Period) => void;
    addNotification: (n: Omit<Notification, 'id' | 'at'>) => void;
    clearNotifications: () => void;
}
export declare const useUiStore: import("zustand").UseBoundStore<import("zustand").StoreApi<UiState>>;
export {};
