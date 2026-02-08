import { Module } from '@nestjs/common'; 
import { Userervice } from './user.service'; 
import { UserController } from './user.controller'; 
import { TypeOrmModule } from '@nestjs/typeorm';  // เพิ่ม 
import { User } from './user.entity';  // เพิ่ม 
@Module({ 
imports: [TypeOrmModule.forFeature([User])],  // เพิ่ม 
providers: [Userervice], 
controllers: [UserController], 
}) 
export class UserModule {}