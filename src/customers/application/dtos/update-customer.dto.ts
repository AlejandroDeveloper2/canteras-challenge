import { IsEnum, IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

import { CustomerRole } from '../../domain/entities/customer.entity';

export class UpdateCustomerDto {
  @ApiPropertyOptional({
    example: 'John Doe Updated',
    description: 'The updated name of the customer',
  })
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    enum: CustomerRole,
    example: CustomerRole.ADMIN,
    description: 'The updated role of the customer',
  })
  @IsEnum(CustomerRole)
  @IsOptional()
  role?: CustomerRole;
}
