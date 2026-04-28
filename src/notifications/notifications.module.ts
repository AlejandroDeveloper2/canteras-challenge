import { Module } from '@nestjs/common';

/** Modulos */
import { MessagingModule } from '../shared/messaging/messaging.module';

/** Consumidores */
import { ShipmentNotificationConsumer } from './application/consumers/shipment-notification.consumer';
import { ShipmentAuditConsumer } from './application/consumers/shipment-audit.consumer';

@Module({
  imports: [MessagingModule],
  providers: [ShipmentNotificationConsumer, ShipmentAuditConsumer],
})
export class NotificationsModule {}
