import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { Payment } from './payment.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Get()
  findAll(): Promise<Payment[]> {
    return this.paymentsService.findAll();
  }

  @Get('student/:studentId')
  findByStudent(@Param('studentId') studentId: string): Promise<Payment[]> {
    return this.paymentsService.findByStudent(+studentId);
  }

  @Post()
  create(@Body() paymentData: Partial<Payment>): Promise<Payment> {
    return this.paymentsService.create(paymentData);
  }
}