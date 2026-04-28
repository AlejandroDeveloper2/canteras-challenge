import { Shipment } from '../../../domain/entities';

import { TypeOrmShipmentSchema } from './typeorm-shipment.schema';

export class ShipmentMapper {
  static toDomain(schema: TypeOrmShipmentSchema): Shipment {
    return new Shipment(
      schema.id,
      schema.trackingNumber,
      schema.senderId,
      schema.recipientId,
      Number(schema.declaredValue),
      Number(schema.shippingCost),
      schema.type,
      schema.status,
      schema.metadata,
      schema.createdAt,
      schema.updatedAt,
    );
  }

  static toPersistence(domain: Shipment): TypeOrmShipmentSchema {
    const schema = new TypeOrmShipmentSchema();
    schema.id = domain.id;
    schema.trackingNumber = domain.trackingNumber;
    schema.senderId = domain.senderId;
    schema.recipientId = domain.recipientId;
    schema.declaredValue = domain.declaredValue;
    schema.shippingCost = domain.shippingCost;
    schema.type = domain.type;
    schema.status = domain.status;
    schema.metadata = domain.metadata;
    return schema;
  }
}
