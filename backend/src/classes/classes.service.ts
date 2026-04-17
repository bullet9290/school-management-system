import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Class } from './class.entity';

@Injectable()
export class ClassesService {
  constructor(
    @InjectRepository(Class)
    private classesRepository: Repository<Class>,
  ) {}

  async findAll(): Promise<Class[]> {
    return this.classesRepository.find({
      relations: ['teacher', 'teacher.user', 'students', 'subjects'],
    });
  }

  async findOne(id: number): Promise<Class> {
    const classEntity = await this.classesRepository.findOne({
      where: { id },
      relations: ['teacher', 'teacher.user', 'students', 'subjects'],
    });
    if (!classEntity) throw new NotFoundException('Class not found');
    return classEntity;
  }

  async findByTeacherId(teacherId: number): Promise<Class[]> {
    return this.classesRepository.find({
      where: { teacherId },
      relations: ['students'],
    });
  }

  create(classData: Partial<Class>): Promise<Class> {
    const classEntity = this.classesRepository.create(classData);
    return this.classesRepository.save(classEntity);
  }

  async update(id: number, classData: Partial<Class>): Promise<Class> {
    await this.classesRepository.update(id, classData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.classesRepository.delete(id);
  }
}