import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Driver } from './driver.entity';
import { Load } from '../loads/load.entity';

@Injectable()
export class DriversService {
  constructor(
    @InjectRepository(Driver) private readonly driverRepo: Repository<Driver>,
    @InjectRepository(Load)   private readonly loadRepo:   Repository<Load>,
  ) {}

  async findAll(sort = 'revenue', order = 'desc') {
    const allDrivers = await this.driverRepo.find({
      where: { status: In(['active', 'on_trip', 'rest']) },
    });

    const rawStats = await this.loadRepo
      .createQueryBuilder('l')
      .select('l.driver_id', 'driver_id')
      .addSelect('COUNT(*)',          'total_loads')
      .addSelect('SUM(l.revenue)',    'total_revenue')
      .addSelect('SUM(l.miles)',      'total_miles')
      .addSelect('SUM(l.fuel_cost)',  'total_fuel')
      .addSelect('SUM(l.driver_pay)', 'total_driver_pay')
      .groupBy('l.driver_id')
      .getRawMany();

    const statsMap = new Map(rawStats.map((s: any) => [s.driver_id, s]));

    const enriched = allDrivers.map((d: Driver) => {
      const s: any = statsMap.get(d.id) || {};
      const revenue = parseFloat(s.total_revenue) || 0;
      const miles   = parseFloat(s.total_miles)   || 0;
      return {
        ...d,
        loads:      parseInt(s.total_loads)        || 0,
        revenue,
        miles,
        fuel:       parseFloat(s.total_fuel)       || 0,
        driver_pay: parseFloat(s.total_driver_pay) || 0,
        rpm: miles > 0 ? `$${(revenue / miles).toFixed(2)}` : '$0.00',
      };
    });

    enriched.sort((a: any, b: any) => {
      const av = a[sort] ?? 0;
      const bv = b[sort] ?? 0;
      return order === 'desc' ? bv - av : av - bv;
    });

    return enriched.map((d: any, i: number) => ({ ...d, rank: i + 1 }));
  }

  async findOne(id: string): Promise<Driver> {
    const found = await this.driverRepo.findOne({ where: { id } });
    if (!found) throw new NotFoundException('Driver not found');
    return found;
  }

  async create(dto: Partial<Driver>): Promise<Driver> {
    const entity = this.driverRepo.create(dto);
    return this.driverRepo.save(entity);
  }

  async update(id: string, dto: Partial<Driver>): Promise<Driver> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.driverRepo.save(entity);
  }

  async remove(id: string) {
    const entity = await this.findOne(id);
    entity.status = 'inactive';
    await this.driverRepo.save(entity);
    return { message: 'Driver deactivated', id };
  }

  async getMetrics() {
    const active = await this.driverRepo.count({ where: { status: 'active' } });
    const onTrip = await this.driverRepo.count({ where: { status: 'on_trip' } });
    const total  = await this.driverRepo.count();

    const perDriver = await this.loadRepo
      .createQueryBuilder('l')
      .select('l.driver_id', 'driver_id')
      .addSelect('COUNT(*)', 'cnt')
      .groupBy('l.driver_id')
      .getRawMany();

    const avgLoads = perDriver.length
      ? perDriver.reduce((s: number, r: any) => s + parseInt(r.cnt), 0) / perDriver.length
      : 0;

    return {
      active,
      on_trip: onTrip,
      total,
      avg_loads_per_driver: parseFloat(avgLoads.toFixed(1)),
    };
  }
}