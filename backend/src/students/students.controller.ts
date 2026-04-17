import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, NotFoundException } from '@nestjs/common';
import { StudentsService } from './students.service';
import { Student } from './student.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('students')
@UseGuards(JwtAuthGuard)
export class StudentsController {
  constructor(private studentsService: StudentsService) {}

  @Get()
  findAll(): Promise<Student[]> {
    return this.studentsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const student = await this.studentsService.findOne(+id);
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  @Post()
  create(@Body() studentData: Partial<Student>): Promise<Student> {
    return this.studentsService.create(studentData);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() studentData: Partial<Student>) {
    return this.studentsService.update(+id, studentData);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.studentsService.remove(+id);
    return { deleted: true };
  }
}