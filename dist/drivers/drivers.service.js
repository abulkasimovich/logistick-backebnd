"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DriversService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const driver_entity_1 = require("./driver.entity");
const load_entity_1 = require("../loads/load.entity");
let DriversService = class DriversService {
    constructor(driverRepo, loadRepo) {
        this.driverRepo = driverRepo;
        this.loadRepo = loadRepo;
    }
    async findAll(sort = 'revenue', order = 'desc') {
        const allDrivers = await this.driverRepo.find({
            where: { status: (0, typeorm_2.In)(['active', 'on_trip', 'rest']) },
        });
        const rawStats = await this.loadRepo
            .createQueryBuilder('l')
            .select('l.driver_id', 'driver_id')
            .addSelect('COUNT(*)', 'total_loads')
            .addSelect('SUM(l.revenue)', 'total_revenue')
            .addSelect('SUM(l.miles)', 'total_miles')
            .addSelect('SUM(l.fuel_cost)', 'total_fuel')
            .addSelect('SUM(l.driver_pay)', 'total_driver_pay')
            .groupBy('l.driver_id')
            .getRawMany();
        const statsMap = new Map(rawStats.map((s) => [s.driver_id, s]));
        const enriched = allDrivers.map((d) => {
            const s = statsMap.get(d.id) || {};
            const revenue = parseFloat(s.total_revenue) || 0;
            const miles = parseFloat(s.total_miles) || 0;
            return {
                ...d,
                loads: parseInt(s.total_loads) || 0,
                revenue,
                miles,
                fuel: parseFloat(s.total_fuel) || 0,
                driver_pay: parseFloat(s.total_driver_pay) || 0,
                rpm: miles > 0 ? `$${(revenue / miles).toFixed(2)}` : '$0.00',
            };
        });
        enriched.sort((a, b) => {
            const av = a[sort] ?? 0;
            const bv = b[sort] ?? 0;
            return order === 'desc' ? bv - av : av - bv;
        });
        return enriched.map((d, i) => ({ ...d, rank: i + 1 }));
    }
    async findOne(id) {
        const found = await this.driverRepo.findOne({ where: { id } });
        if (!found)
            throw new common_1.NotFoundException('Driver not found');
        return found;
    }
    async create(dto) {
        const entity = this.driverRepo.create(dto);
        return this.driverRepo.save(entity);
    }
    async update(id, dto) {
        const entity = await this.findOne(id);
        Object.assign(entity, dto);
        return this.driverRepo.save(entity);
    }
    async remove(id) {
        const entity = await this.findOne(id);
        entity.status = 'inactive';
        await this.driverRepo.save(entity);
        return { message: 'Driver deactivated', id };
    }
    async getMetrics() {
        const active = await this.driverRepo.count({ where: { status: 'active' } });
        const onTrip = await this.driverRepo.count({ where: { status: 'on_trip' } });
        const total = await this.driverRepo.count();
        const perDriver = await this.loadRepo
            .createQueryBuilder('l')
            .select('l.driver_id', 'driver_id')
            .addSelect('COUNT(*)', 'cnt')
            .groupBy('l.driver_id')
            .getRawMany();
        const avgLoads = perDriver.length
            ? perDriver.reduce((s, r) => s + parseInt(r.cnt), 0) / perDriver.length
            : 0;
        return {
            active,
            on_trip: onTrip,
            total,
            avg_loads_per_driver: parseFloat(avgLoads.toFixed(1)),
        };
    }
};
exports.DriversService = DriversService;
exports.DriversService = DriversService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(driver_entity_1.Driver)),
    __param(1, (0, typeorm_1.InjectRepository)(load_entity_1.Load)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DriversService);
//# sourceMappingURL=drivers.service.js.map