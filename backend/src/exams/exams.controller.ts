import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, NotFoundException } from '@nestjs/common';
import { ExamsService } from './exams.service';
import { Exam } from './exam.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('exams')
@UseGuards(JwtAuthGuard)
export class ExamsController {
  constructor(private examsService: ExamsService) {}

  @Get()
  findAll(): Promise<Exam[]> {
    return this.examsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const exam = await this.examsService.findOne(+id);
    if (!exam) throw new NotFoundException('Exam not found');
    return exam;
  }

  @Post()
  create(@Body() examData: Partial<Exam>): Promise<Exam> {
    return this.examsService.create(examData);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() examData: Partial<Exam>) {
    return this.examsService.update(+id, examData);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.examsService.remove(+id);
    return { deleted: true };
  }
}