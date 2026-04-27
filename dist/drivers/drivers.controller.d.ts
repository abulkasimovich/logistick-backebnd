import { DriversService } from './drivers.service';
export declare class DriversController {
    private readonly driversService;
    constructor(driversService: DriversService);
    findAll(sort?: string, order?: string): Promise<any[]>;
    getMetrics(): Promise<{
        active: number;
        on_trip: number;
        total: number;
        avg_loads_per_driver: number;
    }>;
    findOne(id: string): Promise<import("./driver.entity").Driver>;
    create(body: any): Promise<import("./driver.entity").Driver>;
    update(id: string, body: any): Promise<import("./driver.entity").Driver>;
    remove(id: string): Promise<{
        message: string;
        id: string;
    }>;
}
