import type { OverviewStats, MonthlyStats, Driver, Dispatcher, Customer, Period } from '../types';
export declare const statsService: {
    getOverview: (period?: Period) => Promise<OverviewStats>;
    getMonthly: (period?: Period) => Promise<MonthlyStats[]>;
    getFinancials: (period?: Period) => Promise<any>;
};
export declare const driversService: {
    getAll: (sort?: string, order?: string) => Promise<Driver[]>;
    getMetrics: () => Promise<any>;
    create: (data: Partial<Driver>) => Promise<Driver>;
    update: (id: string, data: Partial<Driver>) => Promise<Driver>;
    remove: (id: string) => Promise<any>;
};
export declare const dispatchersService: {
    getAll: () => Promise<Dispatcher[]>;
    create: (data: Partial<Dispatcher>) => Promise<Dispatcher>;
    update: (id: string, data: Partial<Dispatcher>) => Promise<Dispatcher>;
    remove: (id: string) => Promise<any>;
};
export declare const customersService: {
    getAll: () => Promise<Customer[]>;
    create: (data: Partial<Customer>) => Promise<Customer>;
    update: (id: string, data: Partial<Customer>) => Promise<Customer>;
    remove: (id: string) => Promise<any>;
};
