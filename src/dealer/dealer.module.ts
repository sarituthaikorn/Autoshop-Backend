import { Module } from '@nestjs/common';
import { DealerController } from './dealer.controller';
import { DealerService } from './dealer.service';
import { TypeOrmModule } from '@nestjs/typeorm';  // เพิ่ม 
import { Dealer } from './dealer.entity';  // เพิ่ม 

@Module({
  imports: [TypeOrmModule.forFeature([Dealer])],  // เพิ่ม
  controllers: [DealerController],
  providers: [DealerService]
})
export class DealerModule {}
