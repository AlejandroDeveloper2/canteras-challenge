import { ShipmentType } from '../entities/shipment.entity';

export abstract class ShippingStrategyPort {
  abstract type: ShipmentType;
  abstract calculateCost(
    declaredValue: number,
    metadata: Record<string, any>,
  ): number;
  abstract validate(metadata: Record<string, any>, declaredValue: number): void;
}
