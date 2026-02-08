import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Car } from './car.entity';
@Injectable()
export class CarService {
    constructor(
        @InjectRepository(Car)
        private CarsRepository: Repository<Car>
    ) { }
    // Read: Get all Cars 
    async findAll(): Promise<Car[]> {
        return this.CarsRepository.find();
    }
    // Read: Get one Car by id 
    async findOne(id: number): Promise<Car> {
        const Car = await this.CarsRepository.findOneBy({ id });
        if (!Car) {
            throw new NotFoundException(`Car with ID ${id} not found`);
        }
        return Car;
    }
    // Create: Add new Car 
    async create(Car: Car): Promise<Car> {
        return this.CarsRepository.save(Car);
    }
    // Update: Edit Car by id 
    async update(id: number, Car: Partial<Car>): Promise<Car> {
        const existingCar = await this.CarsRepository.findOneBy({ id });
        if (!existingCar) {
            throw new NotFoundException(`Car with ID ${id} not found`);
        }
        await this.CarsRepository.update(id, Car);
        const updatedCar = await this.CarsRepository.findOneBy({ id });
        if (!updatedCar) {
            throw new NotFoundException(`Car with ID ${id} not found after update`);
        }
        return updatedCar;
    }
    // Delete: Remove Car by id 
    async remove(id: number): Promise<void> {
        const existingCar = await this.CarsRepository.findOneBy({ id });
        if (!existingCar) {
            throw new NotFoundException(`Car with ID ${id} not found`);
        }
        await this.CarsRepository.delete(id); // Ensure deletion is handled properly 
    }
} 