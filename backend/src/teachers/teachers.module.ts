import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Teacher } from './teacher.entity';
import { TeachersService } from './teachers.service';
import { TeachersController } from './teachers.controller';
import { UsersModule } from '../users/users.module';
import { ClassesModule } from '../classes/classes.module'; // ✅ import

@Module({
  imports: [
    TypeOrmModule.forFeature([Teacher]),
    UsersModule,
    ClassesModule, // ✅ now ClassesService is available
  ],
  providers: [TeachersService],
  controllers: [TeachersController],
})
export class TeachersModule {}