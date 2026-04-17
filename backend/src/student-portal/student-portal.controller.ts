import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { StudentPortalService } from './student-portal.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('student')
@UseGuards(JwtAuthGuard)
export class StudentPortalController {
  constructor(private studentPortalService: StudentPortalService) {}

  @Get('profile')
  async getProfile(@Request() req) {
    return this.studentPortalService.getProfile(req.user.userId);
  }
}