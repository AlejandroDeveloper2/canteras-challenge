import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

/** Puertos */
import { CUSTOMER_REPOSITORY } from './domain/ports/customer-repository.port';

/** Casos de uso */
import {
  CreateCustomerUseCase,
  GetCustomerUseCase,
  ListCustomersUseCase,
  UpdateCustomerUseCase,
  DeactivateCustomerUseCase,
} from './application/use-cases';

/** Esquemas y repositorios */
import { TypeOrmCustomerSchema } from './infrastructure/persistence/typeorm-customer-repository/customer.schema';
import { TypeORMCustomerRepository } from './infrastructure/persistence';

/** Controladores */
import { CustomerController } from './infrastructure/controllers/customer.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TypeOrmCustomerSchema])],
  controllers: [CustomerController],
  providers: [
    CreateCustomerUseCase,
    GetCustomerUseCase,
    ListCustomersUseCase,
    UpdateCustomerUseCase,
    DeactivateCustomerUseCase,
    {
      provide: CUSTOMER_REPOSITORY,
      useClass: TypeORMCustomerRepository,
    },
  ],
  exports: [CUSTOMER_REPOSITORY],
})
export class CustomersModule {}
