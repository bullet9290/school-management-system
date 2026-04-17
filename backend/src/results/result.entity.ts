import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Exam } from '../exams/exam.entity';
import { Student } from '../students/student.entity';

@Entity('Result')
export class Result {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  examId: number;

  @Column()
  studentId: number;

  @Column('float')
  marksObtained: number;

  @Column({ nullable: true })
  grade: string;

  @ManyToOne(() => Exam, exam => exam.results)
  @JoinColumn({ name: 'examId' })
  exam: Exam;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;
}