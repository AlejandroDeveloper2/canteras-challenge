import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcrypt';

/** Entidades de dominio */
import { Customer } from '../../domain/entities';

/** Exepciones de dominio */
import { EmailAlreadyExistsException } from '../../domain/exceptions/customer.exceptions';

/** Puertos */
import { CUSTOMER_REPOSITORY } from '../../domain/ports/customer-repository.port';
import type { CustomerRepositoryPort } from '../../domain/ports/customer-repository.port';

/** Dtos */
import { CreateCustomerDto } from '../dtos';

@Injectable()
export class CreateCustomerUseCase {
  constructor(
    @Inject(CUSTOMER_REPOSITORY)
    private readonly repository: CustomerRepositoryPort,
  ) {}

  async execute(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const existing = await this.repository.findByEmail(createCustomerDto.email);

    if (existing)
      throw new EmailAlreadyExistsException(createCustomerDto.email);

    const hashedPassword = await bcrypt.hash(createCustomerDto.password, 10);

    const customer = new Customer(
      uuidv4(),
      createCustomerDto.name,
      createCustomerDto.email,
      hashedPassword,
      createCustomerDto.role,
      true,
      createCustomerDto.address,
      new Date(),
      new Date(),
    );

    return this.repository.save(customer);
  }
}
