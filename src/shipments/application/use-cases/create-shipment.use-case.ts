import { Inject, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

/** Entidades de dominio */
import { Shipment, ShipmentStatus, ShipmentType } from '../../domain/entities';

/** Excepciones de dominio */
import { InvalidShipmentException } from '../../domain/exceptions/shipment.exceptions';

/** Puertos */
import { SHIPMENT_REPOSITORY } from '../../domain/ports/shipment-repository.port';
import { ShipmentRepositoryPort } from '../../domain/ports/shipment-repository.port';

import {
  EVENT_PUBLISHER,
  EventPublisherPort,
} from '../../../shared/messaging/ports/event-publisher.port';

import {
  CUSTOMER_REPOSITORY,
  CustomerRepositoryPort,
} from '../../../customers/domain/ports/customer-repository.port';

import {
  SHIPPING_STRATEGY_FACTORY,
  ShippingStrategyFactoryPort,
} from '../../domain/strategies/shipping-strategy.factory.port';

/** Dtos */
import { CreateShipmentDto } from '../dtos';

@Injectable()
export class CreateShipmentUseCase {
  constructor(
    @Inject(SHIPMENT_REPOSITORY)
    private readonly repository: ShipmentRepositoryPort,
    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisherPort,
    @Inject(CUSTOMER_REPOSITORY)
    private readonly customerRepository: CustomerRepositoryPort,
    @Inject(SHIPPING_STRATEGY_FACTORY)
    private readonly strategyFactory: ShippingStrategyFactoryPort,
  ) {}

  async execute(createShipmentDto: CreateShipmentDto): Promise<Shipment> {
    if (createShipmentDto.senderId === createShipmentDto.recipientId)
      throw new InvalidShipmentException(
        'Sender and recipient must be different',
      );

    if (createShipmentDto.declaredValue <= 0) {
      throw new InvalidShipmentException(
        'Declared value must be greater than 0',
      );
    }

    const [sender, recipient] = await Promise.all([
      this.customerRepository.findById(createShipmentDto.senderId),
      this.customerRepository.findById(createShipmentDto.recipientId),
    ]);

    if (!sender || !sender.isActive)
      throw new InvalidShipmentException('Sender not found or inactive');

    if (!recipient || !recipient.isActive)
      throw new InvalidShipmentException('Recipient not found or inactive');

    const strategy = this.strategyFactory.getStrategy(createShipmentDto.type);

    try {
      strategy.validate(
        createShipmentDto.metadata,
        createShipmentDto.declaredValue,
      );
    } catch (error: unknown) {
      const e = error as Error;
      throw new InvalidShipmentException(e.message);
    }

    const shippingCost = strategy.calculateCost(
      createShipmentDto.declaredValue,
      createShipmentDto.metadata,
    );

    let status = ShipmentStatus.DELIVERED;
    let eventTopic = 'shipment.dispatched';

    if (createShipmentDto.type === ShipmentType.INTERNATIONAL) {
      status = ShipmentStatus.IN_CUSTOMS;
      eventTopic = 'shipment.in_customs';
    }

    const shipment = new Shipment(
      uuidv4(),
      `TRK-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      createShipmentDto.senderId,
      createShipmentDto.recipientId,
      createShipmentDto.declaredValue,
      shippingCost,
      createShipmentDto.type,
      status,
      createShipmentDto.metadata,
      new Date(),
      new Date(),
    );

    const savedShipment = await this.repository.save(shipment);

    try {
      await this.eventPublisher.publish(eventTopic, savedShipment, 'id');
    } catch (error) {
      console.error('Failed to publish event', error);
    }

    return savedShipment;
  }
}
