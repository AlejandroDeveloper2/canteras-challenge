import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

/** Claves */
import { SHIPMENT_REPOSITORY } from './domain/ports/shipment-repository.port';
import { SHIPPING_STRATEGY_FACTORY } from './domain/strategies/shipping-strategy.factory.port';

/** Casos de uso */
import {
  CreateShipmentUseCase,
  UpdateShipmentStatusUseCase,
} from './application/use-cases';

/** Fabrica de Estrategias */
import { ShippingStrategyFactoryImpl } from './application/strategies/shipping-strategy.factory.impl';

/** Esquemas de DB */
import { TypeOrmShipmentSchema } from './infrastructure/persistence/typeorm-shipment-repository/typeorm-shipment.schema';

/** Repositorios */
import { TypeORMShipmentRepository } from './infrastructure/persistence/typeorm-shipment-repository/typeorm-shipment.repository';

/** Controladores */
import { ShipmentController } from './infrastructure/controllers/shipment.controller';

/** Modulos */
import { CustomersModule } from '../customers/customers.module';
import { MessagingModule } from '../shared/messaging/messaging.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([TypeOrmShipmentSchema]),
    CustomersModule,
    MessagingModule,
  ],
  controllers: [ShipmentController],
  providers: [
    CreateShipmentUseCase,
    UpdateShipmentStatusUseCase,
    {
      provide: SHIPMENT_REPOSITORY,
      useClass: TypeORMShipmentRepository,
    },
    {
      provide: SHIPPING_STRATEGY_FACTORY,
      useClass: ShippingStrategyFactoryImpl,
    },
  ],
})
export class ShipmentModule {}
