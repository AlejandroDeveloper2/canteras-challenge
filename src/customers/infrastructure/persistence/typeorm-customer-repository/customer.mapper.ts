import { TypeOrmCustomerSchema } from './customer.schema';

import { Customer } from '../../../domain/entities';

export class CustomerMapper {
  static toDomain(schema: TypeOrmCustomerSchema): Customer {
    return new Customer(
      schema.id,
      schema.name,
      schema.email,
      schema.password,
      schema.role,
      schema.isActive,
      schema.address,
      schema.createdAt,
      schema.updatedAt,
    );
  }

  static toPersistence(domain: Customer): TypeOrmCustomerSchema {
    const schema = new TypeOrmCustomerSchema();
    schema.id = domain.id;
    schema.name = domain.name;
    schema.email = domain.email;
    schema.password = domain.password;
    schema.role = domain.role;
    schema.isActive = domain.isActive;
    schema.address = domain.address;
    return schema;
  }
}
