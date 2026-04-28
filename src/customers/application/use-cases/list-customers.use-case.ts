import { Inject, Injectable } from '@nestjs/common';

/** Entidades de dominio */
import { Customer } from '../../domain/entities';

/** Puertos */
import {
  CUSTOMER_REPOSITORY,
  CustomerRepositoryPort,
} from '../../domain/ports/customer-repository.port';

@Injectable()
export class ListCustomersUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepositoryPort,
  ) {}

  async execute(): Promise<Customer[]> {
    return this.repository.findAll();
  }
}
