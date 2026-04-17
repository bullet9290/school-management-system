import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Class } from './class.entity';
import { Teacher } from '../teachers/teacher.entity';
import { User } from '../users/user.entity';
import { Student } from '../students/student.entity';
import { Subject } from '../subjects/subject.entity';
import { ClassesService } from './classes.service';
import { ClassesController } from './classes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Class, Teacher, User, Student, Subject])],
  providers: [ClassesService],
  controllers: [ClassesController],
  exports: [ClassesService], // ✅ ADD THIS LINE
})
export class ClassesModule {}