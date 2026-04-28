import { Inject, Injectable } from '@nestjs/common';

/** Entidades de dominio */
import { Customer } from '../../domain/entities';

/** Exepciones de dominio */
import { CustomerNotFoundException } from '../../domain/exceptions/customer.exceptions';

/** Puertos */
import { CUSTOMER_REPOSITORY } from '../../domain/ports/customer-repository.port';
import type { CustomerRepositoryPort } from '../../domain/ports/customer-repository.port';

/** Dtos */
import { UpdateCustomerDto } from '../dtos';

@Injectable()
export class UpdateCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepositoryPort,
  ) {}

  async execute(
    id: string,
    updateCustomerDto: UpdateCustomerDto,
  ): Promise<Customer> {
    const customer = await this.repository.findById(id);

    if (!customer) {
      throw new CustomerNotFoundException(id);
    }

    if (updateCustomerDto.name) customer.updateName(updateCustomerDto.name);
    if (updateCustomerDto.role) customer.updateRole(updateCustomerDto.role);

    return this.repository.update(customer);
  }
}
