import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fee } from './fee.entity';
import { Payment } from '../payments/payment.entity';

@Injectable()
export class FeesService {
  constructor(
    @InjectRepository(Fee)
    private feesRepository: Repository<Fee>,
    @InjectRepository(Payment)
    private paymentsRepository: Repository<Payment>,
  ) {}

  findAll(): Promise<Fee[]> {
    return this.feesRepository.find({ relations: ['class'] });
  }

  async findOne(id: number): Promise<Fee | null> {
    return this.feesRepository.findOne({ where: { id }, relations: ['class'] });
  }

  create(feeData: Partial<Fee>): Promise<Fee> {
    const fee = this.feesRepository.create(feeData);
    return this.feesRepository.save(fee);
  }

  async update(id: number, feeData: Partial<Fee>): Promise<Fee> {
    await this.feesRepository.update(id, feeData);
    const updated = await this.findOne(id);
    if (!updated) throw new NotFoundException('Fee not found');
    return updated;
  }

  async remove(id: number): Promise<void> {
    await this.feesRepository.delete(id);
  }

  async getTotalPendingFees() {
    // Get all fees and sum their amounts
    const allFees = await this.feesRepository.find();
    const totalFees = allFees.reduce((sum, fee) => sum + fee.amount, 0);

    // Get all payments
    const payments = await this.paymentsRepository.find();
    const totalPaid = payments.reduce((sum, p) => sum + p.amountPaid, 0);

    const pending = Math.max(0, totalFees - totalPaid);
    return { total: pending };
  }
}