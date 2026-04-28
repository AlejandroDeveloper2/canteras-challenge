import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsUUID,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { ShipmentType } from '../../domain/entities';

export class CreateShipmentDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'The ID of the sender (customer)',
  })
  @IsUUID()
  @IsNotEmpty()
  senderId!: string;

  @ApiProperty({
    example: '670e8400-e29b-41d4-a716-446655440001',
    description: 'The ID of the recipient (customer)',
  })
  @IsUUID()
  @IsNotEmpty()
  recipientId!: string;

  @ApiProperty({
    example: 100.5,
    description: 'The declared value of the shipment',
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  declaredValue!: number;

  @ApiProperty({
    enum: ShipmentType,
    example: ShipmentType.STANDARD,
    description: 'The type of the shipment',
  })
  @IsEnum(ShipmentType)
  type!: ShipmentType;

  @ApiProperty({
    example: { weight: 2.5, dimensions: '10x10x10' },
    description: 'Additional metadata for the shipment',
  })
  @IsObject()
  metadata!: Record<string, any>;
}
