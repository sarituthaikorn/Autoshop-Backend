import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dealer } from './dealer.entity';

@Injectable()
export class DealerService {
    constructor(
        @InjectRepository(Dealer)
        private DealersRepository: Repository<Dealer>
    ) { }
    // Read: Get all Dealers 
    async findAll(): Promise<Dealer[]> {
        return this.DealersRepository.find();
    }
    // Read: Get one Dealer by id 
    async findOne(id: number): Promise<Dealer> {
        const Dealer = await this.DealersRepository.findOneBy({ id });
        if (!Dealer) {
            throw new NotFoundException(`Dealer with ID ${id} not found`);
        }
        return Dealer;
    }
    // Create: Add new Dealer 
    async create(Dealer: Dealer): Promise<Dealer> {
        return this.DealersRepository.save(Dealer);
    }
    // Update: Edit Dealer by id 
    async update(id: number, Dealer: Partial<Dealer>): Promise<Dealer> {
        const existingDealer = await this.DealersRepository.findOneBy({ id });
        if (!existingDealer) {
            throw new NotFoundException(`Dealer with ID ${id} not found`);
        }
        await this.DealersRepository.update(id, Dealer);
        const updatedDealer = await this.DealersRepository.findOneBy({ id });
        if (!updatedDealer) {
            throw new NotFoundException(`Dealer with ID ${id} not found after update`);
        }
        return updatedDealer;
    }
    // Delete: Remove Dealer by id 
    async remove(id: number): Promise<void> {
        const existingDealer = await this.DealersRepository.findOneBy({ id });
        if (!existingDealer) {
            throw new NotFoundException(`Dealer with ID ${id} not found`);
        }
        await this.DealersRepository.delete(id); // Ensure deletion is handled properly 
    }
}
