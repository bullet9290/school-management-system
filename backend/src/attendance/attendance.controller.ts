import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('attendance')
@UseGuards(JwtAuthGuard)
export class AttendanceController {
  constructor(private attendanceService: AttendanceService) {}

  @Get()
  async getAttendance(@Query('classId') classId: string, @Query('date') date: string) {
    return this.attendanceService.findByClassAndDate(+classId, new Date(date));
  }

  @Post()
  async markAttendance(@Body() body: { date: string; classId: number; attendanceData: any[] }) {
    const { date, classId, attendanceData } = body;
    const records = attendanceData.map(item => ({
      studentId: item.studentId,
      status: item.status,
      date: new Date(date),
      markedBy: 1, // You should replace with the logged-in teacher's ID
    }));
    return this.attendanceService.createMany(records);
  }

  @Get('today')
  async getTodayAttendance() {
    return this.attendanceService.getTodayAttendancePercentage();
  }
}