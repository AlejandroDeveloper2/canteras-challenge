/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/require-await */
import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { ConfigService } from '@nestjs/config';

import { EventPublisherPort } from '../../ports/event-publisher.port';

@Injectable()
export class RabbitMQEventPublisher
  extends EventPublisherPort
  implements OnModuleInit
{
  private readonly logger = new Logger(RabbitMQEventPublisher.name);
  private exchangeName: string;

  static readonly ROUTING_KEYS = [
    'shipment.created',
    'shipment.in_transit',
    'shipment.out_for_delivery',
    'shipment.delivered',
    'shipment.failed',
    'shipment.returned',
  ];

  constructor(
    private readonly amqpConnection: AmqpConnection,
    private readonly config: ConfigService,
  ) {
    super();
    this.exchangeName = this.config.get<string>(
      'RABBITMQ_EXCHANGE',
      'shipments',
    );
  }

  async onModuleInit(): Promise<void> {
    this.logger.log(
      `[RabbitMQEventPublisher] Exchange "${this.exchangeName}" ready. ` +
        `Routing keys: ${RabbitMQEventPublisher.ROUTING_KEYS.join(', ')}`,
    );
  }

  async publish<T>(
    routingKey: string,
    event: T,
    messageIdKey: keyof T,
  ): Promise<void> {
    await this.amqpConnection.publish(
      this.exchangeName,
      routingKey,
      {
        ...event,
        _publishedAt: new Date().toISOString(),
      },
      {
        // Metadatos del mensaje
        messageId: (event[messageIdKey] as string) ?? crypto.randomUUID(),
        timestamp: Date.now(),
        contentType: 'application/json',
        persistent: true,
      },
    );

    this.logger.log(
      `[RabbitMQEventPublisher] Event published → exchange: "${this.exchangeName}", ` +
        `routingKey: "${routingKey}"`,
      event,
    );
  }
}
