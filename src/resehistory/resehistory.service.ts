import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resehistory } from './resehostory.entity';
@Injectable()
export class ResehistoryService {
    constructor(
        @InjectRepository(Resehistory)
        private ResehistorysRepository: Repository<Resehistory>
    ) { }
    // Read: Get all Resehistorys 
    async findAll(): Promise<Resehistory[]> {
        return this.ResehistorysRepository.find();
    }
    // Read: Get one Resehistory by id 
    async findOne(id: number): Promise<Resehistory> {
        const Resehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!Resehistory) {
            throw new NotFoundException(`Resehistory with ID ${id} not found`);
        }
        return Resehistory;
    }
    // Create: Add new Resehistory 
    async create(Resehistory: Resehistory): Promise<Resehistory> {
        return this.ResehistorysRepository.save(Resehistory);
    }
    // Update: Edit Resehistory by id 
    async update(id: number, Resehistory: Partial<Resehistory>): Promise<Resehistory> {
        const existingResehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!existingResehistory) {
            throw new NotFoundException(`Resehistory with ID ${id} not found`);
        }
        await this.ResehistorysRepository.update(id, Resehistory);
        const updatedResehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!updatedResehistory) {
            throw new NotFoundException(`Resehistory with ID ${id} not found after update`);
        }
        return updatedResehistory;
    }
    // Delete: Remove Resehistory by id 
    async remove(id: number): Promise<void> {
        const existingResehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!existingResehistory) {
            throw new NotFoundException(`Resehistory with ID ${id} not found`);
        }
        await this.ResehistorysRepository.delete(id); // Ensure deletion is handled properly 
    }
} 