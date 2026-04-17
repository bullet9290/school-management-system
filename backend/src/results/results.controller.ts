import { Controller, Post, Body, UseGuards, NotFoundException } from '@nestjs/common';
import { ResultsService } from './results.service';
import { ExamsService } from '../exams/exams.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('results')
@UseGuards(JwtAuthGuard)
export class ResultsController {
  constructor(
    private resultsService: ResultsService,
    private examsService: ExamsService,
  ) {}

  @Post()
  async create(@Body() body: { examId: number; results: any[] }) {
    const exam = await this.examsService.findOne(body.examId);
    if (!exam) {
      throw new NotFoundException('Exam not found');
    }
    return this.resultsService.createMany(body.results, exam);
  }
}