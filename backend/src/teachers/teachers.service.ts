import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from './teacher.entity';

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private readonly repo: Repository<Teacher>,
  ) {}

  findAll(): Promise<Teacher[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Teacher> {
    const teacher = await this.repo.findOne({
      where: { id },
      relations: ['user'], // optional if you need it
    });

    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }

    return teacher;
  }

  async create(data: Partial<Teacher>): Promise<Teacher> {
    const teacher = this.repo.create(data);
    return this.repo.save(teacher);
  }

  async update(id: number, data: Partial<Teacher>): Promise<Teacher> {
    const teacher = await this.findOne(id); // ensures existence
    Object.assign(teacher, data);
    return this.repo.save(teacher);
  }

  async remove(id: number): Promise<void> {
    const teacher = await this.findOne(id); // ensures existence
    await this.repo.remove(teacher);
  }
}