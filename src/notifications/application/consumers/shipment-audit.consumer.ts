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
  async onAnyShipmentEvent<T>(
    event: T,
    messageDateKey: keyof T,
    messageIdKey: keyof T,
    amqpMsg: ConsumeMessage,
  ): Promise<void> {
    const routingKey = amqpMsg.fields.routingKey;
    const messageId = (amqpMsg.properties.messageId as unknown) ?? 'N/A';
    const timestamp = amqpMsg.properties.timestamp
      ? new Date(amqpMsg.properties.timestamp as string).toISOString()
      : ((event[messageDateKey] as string) ?? new Date().toISOString());

    this.logger.log(
      `[Audit] 📋 ${routingKey} | ` +
        `MessageID: ${JSON.stringify(messageId)} | ` +
        `ShipmentID: ${event[messageIdKey] as string} | ` +
        `Timestamp: ${timestamp}`,
    );
    // Aquí persistir en tabla de audit_log
  }
}
