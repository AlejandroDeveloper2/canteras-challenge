import { Customer } from '../entities/customer.entity';

export abstract class CustomerRepositoryPort {
  abstract save(customer: Customer): Promise<Customer>;
  abstract findById(id: string): Promise<Customer | null>;
  abstract findByEmail(email: string): Promise<Customer | null>;
  abstract findAll(): Promise<Customer[]>;
  abstract update(customer: Customer): Promise<Customer>;
}

export const CUSTOMER_REPOSITORY = 'CUSTOMER_REPOSITORY';
