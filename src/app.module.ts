import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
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
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USERNAME', 'postgres'),
        password: config.get<string>('DB_PASSWORD', 'postgres'),
        database: config.get<string>('DB_NAME', 'shipment_db'),
        entities: [TypeOrmShipmentSchema, TypeOrmCustomerSchema],
        synchronize: true,
        retryAttempts: 3,
        retryDelay: 2000,
        connectTimeoutMS: 5000,
      }),
    }),
    ShipmentModule,
    CustomersModule,
    MessagingModule,
  ],
})
export class AppModule {}
