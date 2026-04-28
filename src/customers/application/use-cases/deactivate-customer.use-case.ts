import { Inject, Injectable } from '@nestjs/common';

/** Excepciones de dominio */
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';

/** Puertos */
import {
  CUSTOMER_REPOSITORY,
  CustomerRepositoryPort,
} from '../../domain/ports/customer-repository.port';

@Injectable()
export class DeactivateCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepositoryPort,
  ) {}

  async execute(id: string): Promise<void> {
    const customer = await this.repository.findById(id);
    if (!customer) {
      throw new CustomerNotFoundException(id);
    }

    customer.deactivate();
    await this.repository.update(customer);
  }
}
