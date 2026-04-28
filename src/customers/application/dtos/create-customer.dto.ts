import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { CustomerRole } from '../../domain/entities/customer.entity';

export class CreateCustomerDto {
  @ApiProperty({ example: 'John Doe', description: 'The name of the customer' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'The email of the customer',
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: 'password123',
    description: 'The password of the customer',
    minLength: 6,
  })
  @IsString()
  @MinLength(6)
  password!: string;

  @ApiProperty({
    enum: CustomerRole,
    example: CustomerRole.SENDER,
    description: 'The role of the customer',
  })
  @IsEnum(CustomerRole)
  role!: CustomerRole;

  @ApiProperty({
    example: '123 Main St',
    description: 'The address of the customer',
  })
  @IsString()
  @IsNotEmpty()
  address!: string;
}
