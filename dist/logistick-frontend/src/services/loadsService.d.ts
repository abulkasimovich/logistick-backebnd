import type { Load, PaginatedResponse } from '../types';
export declare const loadsService: {
    getAll: (params?: Record<string, any>) => Promise<PaginatedResponse<Load>>;
    getOne: (id: string) => Promise<Load>;
    create: (data: Partial<Load>) => Promise<Load>;
    update: (id: string, data: Partial<Load>) => Promise<Load>;
    updateStatus: (id: string, status: string) => Promise<any>;
    remove: (id: string) => Promise<any>;
};
