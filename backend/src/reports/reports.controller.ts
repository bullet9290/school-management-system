import { Controller, Get, UseGuards, Res } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { Response } from 'express'; // ✅ import type

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get('students')
  async exportStudents(@Res() res: Response) {
    const csv = await this.reportsService.generateStudentCsv();
    res.header('Content-Type', 'text/csv');
    res.attachment('students.csv');
    res.send(csv);
  }
}