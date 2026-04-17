import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { Class } from '../classes/class.entity';
import { Teacher } from '../teachers/teacher.entity';

@Entity('Subject')
export class Subject {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @ManyToMany(() => Class, classEntity => classEntity.subjects)
  classes: Class[];

  @ManyToMany(() => Teacher, teacher => teacher.subjects)
  teachers: Teacher[];
}