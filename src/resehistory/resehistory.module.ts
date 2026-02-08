import { Module } from '@nestjs/common';
import { ResehistoryService } from './resehistory.service';
import { ResehistoryController } from './resehistory.controller';
import { TypeOrmModule } from '@nestjs/typeorm';  // เพิ่ม 
import { Resehistory } from './resehostory.entity';  // เพิ่ม 
@Module({
  imports: [TypeOrmModule.forFeature([Resehistory])],  // เพิ่ม 
  providers: [ResehistoryService],
  controllers: [ResehistoryController],
})
export class ResehistoryModule { }