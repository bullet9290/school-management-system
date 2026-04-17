import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from '../students/student.entity';
import { StudentPortalService } from './student-portal.service';
import { StudentPortalController } from './student-portal.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Student])],
  providers: [StudentPortalService],
  controllers: [StudentPortalController],
})
export class StudentPortalModule {}