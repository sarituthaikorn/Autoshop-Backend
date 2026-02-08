import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
@Injectable()
export class Userervice {
    constructor(
        @InjectRepository(User)
        private UserRepository: Repository<User>
    ) { }
    // Read: Get all User 
    async findAll(): Promise<User[]> {
        return this.UserRepository.find();
    }
    // Read: Get one User by id 
    async findOne(id: number): Promise<User> {
        const User = await this.UserRepository.findOneBy({ id });
        if (!User) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return User;
    }
    // Create: Add new User 
    async create(User: User): Promise<User> {
        return this.UserRepository.save(User);
    }
    // Update: Edit User by id 
    async update(id: number, User: Partial<User>): Promise<User> {
        const existingUser = await this.UserRepository.findOneBy({ id });
        if (!existingUser) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        await this.UserRepository.update(id, User);
        const updatedUser = await this.UserRepository.findOneBy({ id });
        if (!updatedUser) {
            throw new NotFoundException(`User with ID ${id} not found after update`);
        }
        return updatedUser;
    }
    // Delete: Remove User by id 
    async remove(id: number): Promise<void> {
        const existingUser = await this.UserRepository.findOneBy({ id });
        if (!existingUser) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        await this.UserRepository.delete(id); // Ensure deletion is handled properly 
    }
} 