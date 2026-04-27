import { Repository } from 'typeorm';
import { Driver } from './driver.entity';
import { Load } from '../loads/load.entity';
export declare class DriversService {
    private readonly driverRepo;
    private readonly loadRepo;
    constructor(driverRepo: Repository<Driver>, loadRepo: Repository<Load>);
    findAll(sort?: string, order?: string): Promise<any[]>;
    findOne(id: string): Promise<Driver>;
    create(dto: Partial<Driver>): Promise<Driver>;
    update(id: string, dto: Partial<Driver>): Promise<Driver>;
    remove(id: string): Promise<{
        message: string;
        id: string;
    }>;
    getMetrics(): Promise<{
        active: number;
        on_trip: number;
        total: number;
        avg_loads_per_driver: number;
    }>;
}
