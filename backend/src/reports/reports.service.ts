import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from '../students/student.entity';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  async generateStudentCsv(): Promise<string> {
    const students = await this.studentRepository.find({
      relations: ['user', 'class', 'parent', 'parent.user'],
    });

    const rows = ['Admission No,Name,Class,Parent Email'];
    students.forEach(s => {
      rows.push(`${s.admissionNo},"${s.user.firstName} ${s.user.lastName}",${s.class?.name || ''},${s.parent?.user?.email || ''}`);
    });
    return rows.join('\n');
  }
}