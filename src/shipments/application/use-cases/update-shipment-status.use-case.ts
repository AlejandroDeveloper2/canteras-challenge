import { Inject, Injectable } from '@nestjs/common';

/** Entidades de Dominio */
import { ShipmentStatus } from '../../domain/entities';

/** Excepciones de dominio */
import { ShipmentNotFoundException } from '../../domain/exceptions/shipment.exceptions';

/** Puertos */
import {
  SHIPMENT_REPOSITORY,
  ShipmentRepositoryPort,
} from '../../domain/ports/shipment-repository.port';
import {
  EVENT_PUBLISHER,
  EventPublisherPort,
} from '../../../shared/messaging/ports/event-publisher.port';

/** Dtos */
import { UpdateShipmentStatusDto } from '../dtos';

@Injectable()
export class UpdateShipmentStatusUseCase {
  constructor(
    @Inject(SHIPMENT_REPOSITORY)
    private readonly repository: ShipmentRepositoryPort,
    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisherPort,
  ) {}

  async execute(
    id: string,
    updateShipmentStatusDto: UpdateShipmentStatusDto,
  ): Promise<void> {
    const shipment = await this.repository.findById(id);
    if (!shipment) throw new ShipmentNotFoundException(id);

    shipment.updateStatus(updateShipmentStatusDto.status);
    const updatedShipment = await this.repository.save(shipment);

    let topic = '';
    if (updateShipmentStatusDto.status === ShipmentStatus.DELIVERED)
      topic = 'shipment.dispatched';
    else if (updateShipmentStatusDto.status === ShipmentStatus.IN_CUSTOMS)
      topic = 'shipment.in_customs';
    else if (updateShipmentStatusDto.status === ShipmentStatus.FAILED)
      topic = 'shipment.failed';

    if (topic) await this.eventPublisher.publish(topic, updatedShipment, 'id');
  }
}
