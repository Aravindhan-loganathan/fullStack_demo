import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Admission {

  @PrimaryGeneratedColumn()
  student_id: number;

  @Column()
  student_name: string;

  @Column()
  date_of_birth: string;

  @Column()
  gender: string;

  @Column()
  phone_number: string;
}