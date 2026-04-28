import { Module } from '@nestjs/common';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { ConfigModule, ConfigService } from '@nestjs/config';

/** Puertos */
import { EventPublisherPort } from './ports/event-publisher.port';

/** Adaptadores */
import { RabbitMQEventPublisher } from './infrastructure/adpaters/rabbitmq-event-publisher.adapter';

@Module({
  imports: [
    RabbitMQModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('RABBITMQ_URI', 'amqp://localhost:5672'),
        exchanges: [
          {
            name: config.get<string>('RABBITMQ_EXCHANGE', 'shipments'),
            type: 'topic',
          },
        ],
        connectionInitOptions: { wait: true },
      }),
    }),
  ],
  providers: [
    {
      provide: EventPublisherPort,
      useClass: RabbitMQEventPublisher,
    },
  ],
  exports: [EventPublisherPort, RabbitMQModule],
})
export class MessagingModule {}
