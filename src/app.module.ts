import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm'; // เพิ่มบรรทัดนี ้อีก 1 บรรทัด 
import { DealerModule } from './dealer/dealer.module'; // เปลียนชื่อเปน็ AutoShopModule
import { CarModule } from './car/car.module';
import { UserModule } from './user/user.module';
import { ResehistoryModule } from './resehistory/resehistory.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST ?? 'localhost',
      port: parseInt(process.env.DB_PORT ?? '3306', 10),
      username: process.env.DB_USERNAME ?? 'root',
      password: process.env.DB_PASSWORD ?? '12345678', // เปลี่ยนเป็นของ นศ 
      database: process.env.DB_NAME ?? 'autoshop',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false,
    }),
    DealerModule,
    CarModule,
    UserModule,
    ResehistoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }