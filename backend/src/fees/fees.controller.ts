import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, NotFoundException } from '@nestjs/common';
import { FeesService } from './fees.service';
import { Fee } from './fee.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('fees')
@UseGuards(JwtAuthGuard)
export class FeesController {
  constructor(private feesService: FeesService) {}

  @Get()
  findAll(): Promise<Fee[]> {
    return this.feesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const fee = await this.feesService.findOne(+id);
    if (!fee) throw new NotFoundException('Fee not found');
    return fee;
  }

  @Post()
  create(@Body() feeData: Partial<Fee>): Promise<Fee> {
    return this.feesService.create(feeData);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() feeData: Partial<Fee>) {
    return this.feesService.update(+id, feeData);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.feesService.remove(+id);
    return { deleted: true };
  }
}