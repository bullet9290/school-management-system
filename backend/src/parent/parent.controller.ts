import { Controller, Get, UseGuards, Request, NotFoundException } from '@nestjs/common';
import { ParentService } from './parent.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('parent')
@UseGuards(JwtAuthGuard)
export class ParentController {
  constructor(private parentService: ParentService) {}

  @Get('children')
  async getChildren(@Request() req) {
    const parent = await this.parentService.findByUserId(req.user.userId);
    if (!parent) {
      throw new NotFoundException('Parent profile not found');
    }
    return this.parentService.getChildren(parent.id);
  }
}