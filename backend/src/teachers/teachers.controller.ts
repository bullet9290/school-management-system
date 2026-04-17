import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Request, NotFoundException } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { Teacher } from './teacher.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UsersService } from '../users/users.service';
import { ClassesService } from '../classes/classes.service';

@Controller('teachers')
@UseGuards(JwtAuthGuard)
export class TeachersController {
  constructor(
    private teachersService: TeachersService,
    private usersService: UsersService,
    private classesService: ClassesService, // ✅ should be resolved now
  ) {}

  @Get()
  findAll(): Promise<Teacher[]> {
    return this.teachersService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Teacher> {
    return this.teachersService.findOne(+id);
  }

  @Get('classes')
  async getTeacherClasses(@Request() req) {
    const user = await this.usersService.findById(req.user.userId);
    if (!user || !user.teacher) {
      throw new NotFoundException('Teacher not found');
    }
    return this.classesService.findByTeacherId(user.teacher.id);
  }

  @Post()
  create(@Body() teacherData: Partial<Teacher>): Promise<Teacher> {
    return this.teachersService.create(teacherData);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() teacherData: Partial<Teacher>): Promise<Teacher> {
    return this.teachersService.update(+id, teacherData);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.teachersService.remove(+id);
  }
}