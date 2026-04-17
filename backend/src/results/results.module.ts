import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Result } from './result.entity';
import { ResultsService } from './results.service';
import { ResultsController } from './results.controller';
import { ExamsModule } from '../exams/exams.module'; // ✅ import ExamsModule

@Module({
  imports: [
    TypeOrmModule.forFeature([Result]),
    ExamsModule, // ✅ makes ExamsService available
  ],
  providers: [ResultsService],
  controllers: [ResultsController],
})
export class ResultsModule {}