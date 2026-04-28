import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import { ShipmentStatus } from '../../domain/entities';

export class UpdateShipmentStatusDto {
  @ApiProperty({
    enum: ShipmentStatus,
    example: ShipmentStatus.DELIVERED,
    description: 'The new status of the shipment',
  })
  @IsEnum(ShipmentStatus)
  status!: ShipmentStatus;
}
