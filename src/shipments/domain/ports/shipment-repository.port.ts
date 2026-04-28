import { Shipment } from '../entities/shipment.entity';

export abstract class ShipmentRepositoryPort {
  abstract save(shipment: Shipment): Promise<Shipment>;
  abstract findById(id: string): Promise<Shipment | null>;
  abstract findAll(): Promise<Shipment[]>;
  abstract findByCustomerId(customerId: string): Promise<Shipment[]>;
}

export const SHIPMENT_REPOSITORY = 'SHIPMENT_REPOSITORY';
