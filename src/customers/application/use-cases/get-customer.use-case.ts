import { Inject, Injectable } from '@nestjs/common';

/** Entidades de dominio */
import { Customer } from '../../domain/entities';

/** Excepciones de  dominio */
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';

/** Puertos */
import {
  CUSTOMER_REPOSITORY,
  CustomerRepositoryPort,
} from '../../domain/ports/customer-repository.port';

@Injectable()
export class GetCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepositoryPort,
  ) {}

  async execute(id: string): Promise<Customer> {
    const customer = await this.repository.findById(id);
    if (!customer) throw new CustomerNotFoundException(id);

    return customer;
  }
}
