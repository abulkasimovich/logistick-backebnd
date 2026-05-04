import type { MonthlyStats, OverviewStats } from '../../types';
export declare function RevenueBarChart({ data }: {
    data: MonthlyStats[];
}): import("react").JSX.Element;
export declare function LoadsLineChart({ data }: {
    data: MonthlyStats[];
}): import("react").JSX.Element;
export declare function FuelLineChart({ data }: {
    data: MonthlyStats[];
}): import("react").JSX.Element;
export declare function StatusDonut({ stats }: {
    stats: OverviewStats;
}): import("react").JSX.Element;
export declare function DriversBarChart({ labels, values }: {
    labels: string[];
    values: number[];
}): import("react").JSX.Element;
export declare function DispatchersBarChart({ labels, revenues, profits }: {
    labels: string[];
    revenues: number[];
    profits: number[];
}): import("react").JSX.Element;
export declare function CustomerDonut({ labels, values }: {
    labels: string[];
    values: number[];
}): import("react").JSX.Element;
export declare function CostStackedBar({ data }: {
    data: MonthlyStats[];
}): import("react").JSX.Element;
export declare function ExpenseDonut({ profit, driverPay, fuel }: {
    profit: number;
    driverPay: number;
    fuel: number;
}): import("react").JSX.Element;
