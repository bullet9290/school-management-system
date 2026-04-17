import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, ManyToMany, JoinTable, JoinColumn } from 'typeorm';
import { Teacher } from '../teachers/teacher.entity';
import { Student } from '../students/student.entity';
import { Subject } from '../subjects/subject.entity';

@Entity('Class')
export class Class {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;

  @Column()
  academicYear: string;

  @Column({ nullable: true })
  teacherId: number;

  @ManyToOne(() => Teacher, teacher => teacher.classes)
  @JoinColumn({ name: 'teacherId' })
  teacher: Teacher;

  @OneToMany(() => Student, student => student.class)
  students: Student[];

  @ManyToMany(() => Subject)
  @JoinTable({
    name: '_ClassToSubject',
    joinColumn: { name: 'A', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'B', referencedColumnName: 'id' },
  })
  subjects: Subject[];
}