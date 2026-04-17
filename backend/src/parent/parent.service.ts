import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Parent } from './parent.entity';

@Injectable()
export class ParentService {
  constructor(
    @InjectRepository(Parent)
    private parentRepository: Repository<Parent>,
  ) {}

  async findByUserId(userId: number): Promise<Parent | null> {
    return this.parentRepository.findOne({ where: { userId }, relations: ['user'] });
  }

  async getChildren(parentId: number) {
    const parent = await this.parentRepository.findOne({
      where: { id: parentId },
      relations: [
        'students',
        'students.user',
        'students.class',
        'students.results',
        'students.results.exam',
        'students.results.exam.subject',
        'students.attendance',
      ],
    });
    return parent?.students || [];
  }
}