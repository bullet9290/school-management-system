import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Result } from './result.entity';
import { Exam } from '../exams/exam.entity';

@Injectable()
export class ResultsService {
  constructor(
    @InjectRepository(Result)
    private resultsRepository: Repository<Result>,
  ) {}

  async createMany(resultsData: any[], exam: Exam): Promise<Result[]> {
    const results = resultsData.map(r => {
      const percentage = (r.marksObtained / exam.maxMarks) * 100;
      let grade = 'F';
      if (percentage >= 80) grade = 'A';
      else if (percentage >= 70) grade = 'B';
      else if (percentage >= 60) grade = 'C';
      else if (percentage >= 50) grade = 'D';
      else if (percentage >= 40) grade = 'E';
      return this.resultsRepository.create({
        examId: exam.id,
        studentId: r.studentId,
        marksObtained: r.marksObtained,
        grade,
      });
    });
    return this.resultsRepository.save(results);
  }
}