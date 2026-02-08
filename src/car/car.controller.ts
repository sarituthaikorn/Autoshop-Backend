import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
} from '@nestjs/common';
import { CarService } from './car.service';
import { Car } from './car.entity';
@Controller('Car') // Base URL: /Car 
export class CarController {
    constructor(private readonly CarService: CarService) { }
    @Get() // GET /Car - Get all 
    findAll(): Promise<Car[]> {
        return this.CarService.findAll();
    }
    @Get(':id') // GET /Car/:id - Get one 
    findOne(@Param('id') id: string): Promise<Car> {
        return this.CarService.findOne(parseInt(id));
    }
    @Post() // POST /Car - Create 
    create(@Body() Car: Car): Promise<Car> {
        return this.CarService.create(Car);
    }
    @Put(':id') // PUT /Car/:id - Update 
    update(@Param('id') id: string, @Body() Car: Car): Promise<Car> {
        return this.CarService.update(parseInt(id), Car);
    }
    @Delete(':id') // DELETE /Car/:id - Delete 
    remove(@Param('id') id: string): Promise<void> {
        return this.CarService.remove(parseInt(id));
    }
} 