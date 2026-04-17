import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Class } from '../classes/class.entity';
import { Payment } from '../payments/payment.entity';

@Entity('Fee')
export class Fee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('float')
  amount: number;

  @Column({ nullable: true })
  classId: number;

  @Column({ type: 'date', nullable: true })
  dueDate: Date;

  @ManyToOne(() => Class)
  @JoinColumn({ name: 'classId' })
  class: Class;

  @OneToMany(() => Payment, payment => payment.fee)
  payments: Payment[];
}