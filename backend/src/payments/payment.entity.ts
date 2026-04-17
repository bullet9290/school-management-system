import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Student } from '../students/student.entity';
import { Fee } from '../fees/fee.entity';

@Entity('Payment')
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  studentId: number;

  @Column({ nullable: true })
  feeId: number;

  @Column('float')
  amountPaid: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  paymentDate: Date;

  @Column({ unique: true })
  receiptNo: string;

  @Column()
  method: string; // CASH, MOBILE_MONEY, CARD

  @Column({ nullable: true })
  transactionId: string;

  @ManyToOne(() => Student)
  @JoinColumn({ name: 'studentId' })
  student: Student;

  @ManyToOne(() => Fee, fee => fee.payments)
  @JoinColumn({ name: 'feeId' })
  fee: Fee;
}