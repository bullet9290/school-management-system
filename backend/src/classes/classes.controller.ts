import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, NotFoundException } from '@nestjs/common';
import { ClassesService } from './classes.service';
import { Class } from './class.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('classes')
@UseGuards(JwtAuthGuard)
export class ClassesController {
  constructor(private classesService: ClassesService) {}

  @Get()
  findAll(): Promise<Class[]> {
    return this.classesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const classEntity = await this.classesService.findOne(+id);
    if (!classEntity) throw new NotFoundException('Class not found');
    return classEntity;
  }

  @Post()
  create(@Body() classData: Partial<Class>): Promise<Class> {
    return this.classesService.create(classData);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() classData: Partial<Class>) {
    return this.classesService.update(+id, classData);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.classesService.remove(+id);
    return { deleted: true };
  }
}