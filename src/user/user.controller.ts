import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
} from '@nestjs/common';
import { Userervice } from './user.service';
import { User } from './user.entity';
@Controller('User') // Base URL: /User 
export class UserController {
    constructor(private readonly Userervice: Userervice) { }
    @Get() // GET /User - Get all 
    findAll(): Promise<User[]> {
        return this.Userervice.findAll();
    }
    @Get(':id') // GET /User/:id - Get one f
    indOne(@Param('id') id: string): Promise<User> {
        return this.Userervice.findOne(parseInt(id));
    }
    @Post() // POST /User - Create 
    create(@Body() User: User): Promise<User> {
        return this.Userervice.create(User);
    }
    @Put(':id') // PUT /User/:id - Update 
    update(@Param('id') id: string, @Body() User: User): Promise<User> {
        return this.Userervice.update(parseInt(id), User);
    }
    @Delete(':id') // DELETE /User/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.Userervice.remove(parseInt(id));
    }
} 