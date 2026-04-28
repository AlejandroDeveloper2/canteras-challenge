import { Injectable } from '@nestjs/common';

/** Entidades de dominio */
import { ShipmentType } from '../../domain/entities/shipment.entity';

/** Puertos */
import { ShippingStrategyPort } from '../../domain/strategies/shipping-strategy.port';
import { ShippingStrategyFactoryPort } from '../../domain/strategies/shipping-strategy.factory.port';

/** Implementaciones de las estrategias de envio */
import {
  StandardShippingStrategy,
  ExpressShippingStrategy,
  InternationalShippingStrategy,
  ThirdPartyCarrierStrategy,
} from './shipping-strategies.impl';

@Injectable()
export class ShippingStrategyFactoryImpl implements ShippingStrategyFactoryPort {
  private readonly strategies: Map<ShipmentType, ShippingStrategyPort>;

  constructor() {
    this.strategies = new Map<ShipmentType, ShippingStrategyPort>([
      [ShipmentType.STANDARD, new StandardShippingStrategy()],
      [ShipmentType.EXPRESS, new ExpressShippingStrategy()],
      [ShipmentType.INTERNATIONAL, new InternationalShippingStrategy()],
      [ShipmentType.THIRD_PARTY_CARRIER, new ThirdPartyCarrierStrategy()],
    ]);
  }

  getStrategy(type: ShipmentType): ShippingStrategyPort {
    const strategy = this.strategies.get(type);
    if (!strategy)
      throw new Error(`Shipping strategy for type ${type} not found`);

    return strategy;
  }
}
