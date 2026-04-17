import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exam } from './exam.entity';

@Injectable()
export class ExamsService {
  constructor(
    @InjectRepository(Exam)
    private examsRepository: Repository<Exam>,
  ) {}

  findAll(): Promise<Exam[]> {
    return this.examsRepository.find({ relations: ['subject', 'class'] });
  }

  async findOne(id: number): Promise<Exam | null> {
    return this.examsRepository.findOne({ where: { id }, relations: ['subject', 'class'] });
  }

  create(examData: Partial<Exam>): Promise<Exam> {
    const exam = this.examsRepository.create(examData);
    return this.examsRepository.save(exam);
  }

  async update(id: number, examData: Partial<Exam>): Promise<Exam> {
    await this.examsRepository.update(id, examData);
    const updated = await this.findOne(id);
    if (!updated) throw new NotFoundException('Exam not found');
    return updated;
  }

  async remove(id: number): Promise<void> {
    await this.examsRepository.delete(id);
  }
}