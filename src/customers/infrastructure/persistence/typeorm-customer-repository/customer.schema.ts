import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/** Entidades de dominio */
import { CustomerRole } from '../../../domain/entities';

@Entity('customers')
export class TypeOrmCustomerSchema {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: CustomerRole,
    default: CustomerRole.SENDER,
  })
  role!: CustomerRole;

  @Column({ default: true })
  isActive!: boolean;

  @Column()
  address!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
