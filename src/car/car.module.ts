import { Module } from '@nestjs/common';
import { CarService } from './car.service';
import { CarController } from './car.controller';
import { TypeOrmModule } from '@nestjs/typeorm';  // เพิ่ม 
import { Car } from './car.entity';  // เพิ่ม 

@Module({
  imports: [TypeOrmModule.forFeature([Car])],  // เพิ่ม 
  providers: [CarService],
  controllers: [CarController],
})
export class CarModule { } 