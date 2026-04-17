import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private studentsRepository: Repository<Student>,
  ) {}

  findAll(): Promise<Student[]> {
    return this.studentsRepository.find({ relations: ['user', 'class', 'parent'] });
  }

  async findOne(id: number): Promise<Student | null> {
    return this.studentsRepository.findOne({ where: { id }, relations: ['user', 'class', 'parent'] });
  }

  create(studentData: Partial<Student>): Promise<Student> {
    const student = this.studentsRepository.create(studentData);
    return this.studentsRepository.save(student);
  }

  async update(id: number, studentData: Partial<Student>): Promise<Student> {
    await this.studentsRepository.update(id, studentData);
    const updated = await this.findOne(id);
    if (!updated) throw new NotFoundException('Student not found');
    return updated;
  }

  async remove(id: number): Promise<void> {
    await this.studentsRepository.delete(id);
  }
}