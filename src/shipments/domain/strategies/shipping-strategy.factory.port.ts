import { ShipmentType } from '../entities/shipment.entity';

import { ShippingStrategyPort } from './shipping-strategy.port';

export abstract class ShippingStrategyFactoryPort {
  abstract getStrategy(type: ShipmentType): ShippingStrategyPort;
}

export const SHIPPING_STRATEGY_FACTORY = 'SHIPPING_STRATEGY_FACTORY';
