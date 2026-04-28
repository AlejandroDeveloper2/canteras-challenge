import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/** Entidades de dominio */
import { ShipmentStatus, ShipmentType } from '../../../domain/entities';

@Entity('shipments')
export class TypeOrmShipmentSchema {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  trackingNumber!: string;

  @Column()
  senderId!: string;

  @Column()
  recipientId!: string;

  @Column('decimal', { precision: 12, scale: 2 })
  declaredValue!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  shippingCost!: number;

  @Column({
    type: 'enum',
    enum: ShipmentType,
  })
  type!: ShipmentType;

  @Column({
    type: 'enum',
    enum: ShipmentStatus,
    default: ShipmentStatus.PENDING,
  })
  status!: ShipmentStatus;

  @Column('jsonb')
  metadata!: Record<string, any>;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
