/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/require-await */
import { Injectable, Logger } from '@nestjs/common';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { ConsumeMessage } from 'amqplib';

@Injectable()
export class ShipmentAuditConsumer {
  private readonly logger = new Logger(ShipmentAuditConsumer.name);

  @RabbitSubscribe({
    exchange: 'shipments',
    routingKey: 'shipment.*',
    queue: 'audit.shipments.all',
    queueOptions: { durable: true },
  })
  async onAnyShipmentEvent(
    event: Record<string, any>,
    amqpMsg: ConsumeMessage,
  ): Promise<void> {
    const routingKey = amqpMsg.fields.routingKey;
    const messageId = amqpMsg.properties.messageId ?? 'N/A';
    const timestamp = amqpMsg.properties.timestamp
      ? new Date(amqpMsg.properties.timestamp).toISOString()
      : (event._publishedAt ?? new Date().toISOString());

    this.logger.log(
      `[Audit] 📋 ${routingKey} | ` +
        `MessageID: ${messageId} | ` +
        `ShipmentID: ${event.shipmentId} | ` +
        `Timestamp: ${timestamp}`,
    );
    // Aquí persistir en tabla de audit_log
  }
}
