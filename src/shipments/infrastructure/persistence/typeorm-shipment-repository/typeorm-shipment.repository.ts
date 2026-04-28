/* eslint-disable @typescript-eslint/unbound-method */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

/** Entidades de dominio */
import { Shipment } from '../../../domain/entities';

/** Puertos */
import { ShipmentRepositoryPort } from '../../../domain/ports/shipment-repository.port';

/** Mappers y esquemas */
import { TypeOrmShipmentSchema } from './typeorm-shipment.schema';
import { ShipmentMapper } from './shipment.mapper';

@Injectable()
export class TypeORMShipmentRepository implements ShipmentRepositoryPort {
  constructor(
    @InjectRepository(TypeOrmShipmentSchema)
    private readonly repository: Repository<TypeOrmShipmentSchema>,
  ) {}

  async save(shipment: Shipment): Promise<Shipment> {
    const schema = ShipmentMapper.toPersistence(shipment);
    const savedSchema = await this.repository.save(schema);
    return ShipmentMapper.toDomain(savedSchema);
  }

  async findById(id: string): Promise<Shipment | null> {
    const schema = await this.repository.findOneBy({ id });
    return schema ? ShipmentMapper.toDomain(schema) : null;
  }

  async findAll(): Promise<Shipment[]> {
    const schemas = await this.repository.find();
    return schemas.map(ShipmentMapper.toDomain);
  }

  async findByCustomerId(customerId: string): Promise<Shipment[]> {
    const schemas = await this.repository.find({
      where: [{ senderId: customerId }, { recipientId: customerId }],
    });
    return schemas.map(ShipmentMapper.toDomain);
  }
}
