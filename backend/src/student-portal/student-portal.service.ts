import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from '../students/student.entity';

@Injectable()
export class StudentPortalService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  async getProfile(userId: number) {
    return this.studentRepository.findOne({
      where: { userId },
      relations: [
        'user',
        'class',
        'class.subjects',
        'class.teacher',
        'class.teacher.user',
        'results',
        'results.exam',
        'results.exam.subject',
        'attendance',
      ],
    });
  }
}