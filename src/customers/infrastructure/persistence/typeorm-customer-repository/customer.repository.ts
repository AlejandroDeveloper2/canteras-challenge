import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

/** Entidad de dominio */
import { Customer } from '../../../domain/entities/customer.entity';

/** Puertos */
import { CustomerRepositoryPort } from '../../../domain/ports/customer-repository.port';

/** Esquemas de db y mapeadores */
import { TypeOrmCustomerSchema } from './customer.schema';
import { CustomerMapper } from './customer.mapper';

@Injectable()
export class TypeORMCustomerRepository implements CustomerRepositoryPort {
  constructor(
    @InjectRepository(TypeOrmCustomerSchema)
    private readonly repository: Repository<TypeOrmCustomerSchema>,
  ) {}

  async save(customer: Customer): Promise<Customer> {
    const schema = CustomerMapper.toPersistence(customer);
    const savedSchema = await this.repository.save(schema);
    return CustomerMapper.toDomain(savedSchema);
  }

  async findById(id: string): Promise<Customer | null> {
    const schema = await this.repository.findOneBy({ id });
    return schema ? CustomerMapper.toDomain(schema) : null;
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const schema = await this.repository.findOneBy({ email });
    return schema ? CustomerMapper.toDomain(schema) : null;
  }

  async findAll(): Promise<Customer[]> {
    const schemas = await this.repository.find();
    return schemas.map((schema) => CustomerMapper.toDomain(schema));
  }

  async update(customer: Customer): Promise<Customer> {
    const schema = CustomerMapper.toPersistence(customer);
    const savedSchema = await this.repository.save(schema);
    return CustomerMapper.toDomain(savedSchema);
  }
}
