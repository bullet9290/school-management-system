import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Class } from '../classes/class.entity';
import { Parent } from '../parent/parent.entity';

@Entity('Student')
export class Student {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  admissionNo: string;

  @Column({ type: 'date', nullable: true })
  dateOfBirth: Date;

  @Column({ nullable: true })
  gender: string;

  @Column({ nullable: true })
  address: string;

  @Column({ nullable: true })
  classId: number;

  @Column({ nullable: true })
  parentId: number;

  @Column()
  userId: number;

  @OneToOne(() => User, user => user.student)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Class, classEntity => classEntity.students)
  @JoinColumn({ name: 'classId' })
  class: Class;

  @ManyToOne(() => Parent, parent => parent.students)
  @JoinColumn({ name: 'parentId' })
  parent: Parent;
}