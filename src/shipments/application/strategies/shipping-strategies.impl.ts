/* eslint-disable @typescript-eslint/no-unused-vars */
/** Entidades de dominio */
import { ShipmentType } from '../../domain/entities/shipment.entity';

/** Puertos */
import { ShippingStrategyPort } from '../../domain/strategies/shipping-strategy.port';

export class StandardShippingStrategy implements ShippingStrategyPort {
  type = ShipmentType.STANDARD;

  calculateCost(declaredValue: number): number {
    const cost = declaredValue * 0.001;
    return Math.max(cost, 5000);
  }

  validate(metadata: Record<string, any>, _declaredValue: number): void {
    if (!metadata.weightKg || metadata.weightKg > 20)
      throw new Error('STANDARD strategy: weightKg must be <= 20');
  }
}

export class ExpressShippingStrategy implements ShippingStrategyPort {
  type = ShipmentType.EXPRESS;

  calculateCost(): number {
    return 15000;
  }

  validate(metadata: Record<string, any>, declaredValue: number): void {
    if (!metadata.weightKg || metadata.weightKg > 5)
      throw new Error('EXPRESS strategy: weightKg must be <= 5');

    if (declaredValue > 3000000)
      throw new Error('EXPRESS strategy: declaredValue must be <= 3,000,000');
  }
}

export class InternationalShippingStrategy implements ShippingStrategyPort {
  type = ShipmentType.INTERNATIONAL;

  calculateCost(declaredValue: number): number {
    return 50000 + declaredValue * 0.02;
  }

  validate(metadata: Record<string, any>, declaredValue: number): void {
    if (!metadata.destinationCountry || !metadata.customsDeclaration)
      throw new Error(
        'INTERNATIONAL strategy: destinationCountry and customsDeclaration are required',
      );

    if (declaredValue > 50000000)
      throw new Error(
        'INTERNATIONAL strategy: declaredValue must be <= 50,000,000',
      );
  }
}

export class ThirdPartyCarrierStrategy implements ShippingStrategyPort {
  type = ShipmentType.THIRD_PARTY_CARRIER;

  calculateCost(declaredValue: number): number {
    return declaredValue * 0.05;
  }

  validate(metadata: Record<string, any>, _declaredValue: number): void {
    if (!metadata.carrierName || !metadata.externalTrackingId)
      throw new Error(
        'THIRD_PARTY_CARRIER strategy: carrierName and externalTrackingId are required',
      );
  }
}
