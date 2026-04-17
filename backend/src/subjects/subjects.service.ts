import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subject } from './subject.entity';

@Injectable()
export class SubjectsService {
  constructor(
    @InjectRepository(Subject)
    private subjectsRepository: Repository<Subject>,
  ) {}

  findAll(): Promise<Subject[]> {
    return this.subjectsRepository.find({ relations: ['classes', 'teachers'] });
  }

  async findOne(id: number): Promise<Subject> {
    const subject = await this.subjectsRepository.findOne({
      where: { id },
      relations: ['classes', 'teachers'],
    });
    if (!subject) throw new NotFoundException('Subject not found');
    return subject;
  }

  create(subjectData: Partial<Subject>): Promise<Subject> {
    const subject = this.subjectsRepository.create(subjectData);
    return this.subjectsRepository.save(subject);
  }

  async update(id: number, subjectData: Partial<Subject>): Promise<Subject> {
    await this.subjectsRepository.update(id, subjectData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.subjectsRepository.delete(id);
  }
}