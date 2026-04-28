import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

/** Modulos */
import { ShipmentModule } from './shipments/shipments.module';
import { CustomersModule } from './customers/customers.module';
import { MessagingModule } from './shared/messaging/messaging.module';

/** Esquemas de la base de datos */
import { TypeOrmShipmentSchema } from './shipments/infrastructure/persistence/typeorm-shipment-repository/typeorm-shipment.schema';
import { TypeOrmCustomerSchema } from './customers/infrastructure/persistence/typeorm-customer-repository/customer.schema';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'shipment_db',
      entities: [TypeOrmShipmentSchema, TypeOrmCustomerSchema],
      synchronize: true,
    }),
    ShipmentModule,
    CustomersModule,
    MessagingModule,
  ],
})
export class AppModule {}
