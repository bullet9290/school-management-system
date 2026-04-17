import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { User } from '../users/user.entity';
import { Subject } from '../subjects/subject.entity';
import { Class } from '../classes/class.entity';

@Entity('Teacher')
export class Teacher {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column({ nullable: true })
  qualification: string;

  @OneToOne(() => User, user => user.teacher)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToMany(() => Subject)
  @JoinTable({
    name: '_SubjectToTeacher',
    joinColumn: { name: 'B', referencedColumnName: 'id' },      // B → Teacher.id
    inverseJoinColumn: { name: 'A', referencedColumnName: 'id' }, // A → Subject.id
  })
  subjects: Subject[];

  @OneToMany(() => Class, classEntity => classEntity.teacher)
  classes: Class[];
}