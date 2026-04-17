import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { SubjectsService } from './subjects.service';
import { Subject } from './subject.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('subjects')
@UseGuards(JwtAuthGuard)
export class SubjectsController {
  constructor(private subjectsService: SubjectsService) {}

  @Get()
  findAll(): Promise<Subject[]> {
    return this.subjectsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Subject> {
    return this.subjectsService.findOne(+id);
  }

  @Post()
  create(@Body() subjectData: Partial<Subject>): Promise<Subject> {
    return this.subjectsService.create(subjectData);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() subjectData: Partial<Subject>): Promise<Subject> {
    return this.subjectsService.update(+id, subjectData);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.subjectsService.remove(+id);
  }
}