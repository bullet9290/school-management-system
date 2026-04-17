import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, JoinColumn } from 'typeorm'; // ✅ added Column
import { User } from '../users/user.entity';
import { Student } from '../students/student.entity';

@Entity('Parent')
export class Parent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column() // ✅ now works
  userId: number;

  @OneToOne(() => User, user => user.parent)
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => Student, student => student.parent)
  students: Student[];
}