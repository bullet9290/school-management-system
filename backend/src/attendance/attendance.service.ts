import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Attendance } from './attendance.entity';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private attendanceRepository: Repository<Attendance>,
  ) {}

  findAll(): Promise<Attendance[]> {
    return this.attendanceRepository.find({ relations: ['student', 'teacher'] });
  }

  findByClassAndDate(classId: number, date: Date): Promise<Attendance[]> {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);
    return this.attendanceRepository.find({
      where: {
        student: { classId },
        date: Between(start, end),
      },
      relations: ['student'],
    });
  }

  create(attendanceData: Partial<Attendance>): Promise<Attendance> {
    const attendance = this.attendanceRepository.create(attendanceData);
    return this.attendanceRepository.save(attendance);
  }

  createMany(attendanceArray: Partial<Attendance>[]): Promise<Attendance[]> {
    const attendances = this.attendanceRepository.create(attendanceArray);
    return this.attendanceRepository.save(attendances);
  }

  async getTodayAttendancePercentage() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const attendance = await this.attendanceRepository.find({
      where: {
        date: Between(today, tomorrow),
      },
      relations: ['student'],
    });

    const total = attendance.length;
    const present = attendance.filter(a => a.status === 'PRESENT').length;
    const percentage = total === 0 ? 0 : (present / total) * 100;
    return { percentage, total, present };
  }
}