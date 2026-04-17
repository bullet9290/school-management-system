// src/fees/fees.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fee } from './fee.entity';
import { Payment } from '../payments/payment.entity';
import { FeesService } from './fees.service';
import { FeesController } from './fees.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Fee, Payment])],
  providers: [FeesService],
  controllers: [FeesController],
})
export class FeesModule {}