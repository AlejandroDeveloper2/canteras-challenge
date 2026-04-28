/* eslint-disable @typescript-eslint/require-await */
import { Injectable, Logger } from '@nestjs/common';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';

@Injectable()
export class ShipmentNotificationConsumer {
  private readonly logger = new Logger(ShipmentNotificationConsumer.name);

  @RabbitSubscribe({
    exchange: 'shipments',
    routingKey: 'shipment.created',
    queue: 'notifications.shipment.created',
    queueOptions: { durable: true },
  })
  async onShipmentCreated(event: Record<string, any>): Promise<void> {
    this.logger.log(
      `[Notification] 📦 Shipment CREATED | ` +
        `ID: ${event.shipmentId} | ` +
        `From: ${event.origin} → To: ${event.destination} | ` +
        `Customer: ${event.customerId}`,
    );
    // Integrar: email de confirmación de envío creado
  }

  @RabbitSubscribe({
    exchange: 'shipments',
    routingKey: 'shipment.in_transit',
    queue: 'notifications.shipment.in_transit',
    queueOptions: { durable: true },
  })
  async onShipmentInTransit(event: Record<string, any>): Promise<void> {
    this.logger.log(
      `[Notification] 🚚 Shipment IN TRANSIT | ` +
        `ID: ${event.shipmentId} | ` +
        `Current location: ${event.currentLocation} | ` +
        `ETA: ${event.estimatedDelivery}`,
    );
    // Integrar: push notification / SMS de envío en camino
  }

  @RabbitSubscribe({
    exchange: 'shipments',
    routingKey: 'shipment.out_for_delivery',
    queue: 'notifications.shipment.out_for_delivery',
    queueOptions: { durable: true },
  })
  async onShipmentOutForDelivery(event: Record<string, any>): Promise<void> {
    this.logger.log(
      `[Notification] 🏠 Shipment OUT FOR DELIVERY | ` +
        `ID: ${event.shipmentId} | ` +
        `Driver: ${event.driverId} | ` +
        `Customer: ${event.customerId}`,
    );
    // Integrar: alerta urgente al cliente "llega hoy"
  }

  @RabbitSubscribe({
    exchange: 'shipments',
    routingKey: 'shipment.delivered',
    queue: 'notifications.shipment.delivered',
    queueOptions: { durable: true },
  })
  async onShipmentDelivered(event: Record<string, any>): Promise<void> {
    this.logger.log(
      `[Notification] ✅ Shipment DELIVERED | ` +
        `ID: ${event.shipmentId} | ` +
        `Customer: ${event.customerId} | ` +
        `Delivered at: ${event.deliveredAt}`,
    );
    // Integrar: email de confirmación + solicitud de reseña
  }

  @RabbitSubscribe({
    exchange: 'shipments',
    routingKey: 'shipment.failed',
    queue: 'notifications.shipment.failed',
    queueOptions: { durable: true },
  })
  async onShipmentFailed(event: Record<string, any>): Promise<void> {
    this.logger.error(
      `[Notification] ❌ Shipment FAILED | ` +
        `ID: ${event.shipmentId} | ` +
        `Reason: ${event.reason} | ` +
        `Customer: ${event.customerId}`,
    );
    // Integrar: email/SMS de alerta de fallo al cliente
  }

  @RabbitSubscribe({
    exchange: 'shipments',
    routingKey: 'shipment.returned',
    queue: 'notifications.shipment.returned',
    queueOptions: { durable: true },
  })
  async onShipmentReturned(event: Record<string, any>): Promise<void> {
    this.logger.warn(
      `[Notification] 🔄 Shipment RETURNED | ` +
        `ID: ${event.shipmentId} | ` +
        `Return reason: ${event.returnReason} | ` +
        `Customer: ${event.customerId}`,
    );
    // Integrar: notificación de devolución en proceso
  }
}
