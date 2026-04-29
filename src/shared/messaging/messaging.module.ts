import { Module } from '@nestjs/common';
import { RabbitMQModule, AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { ConfigModule, ConfigService } from '@nestjs/config';

/** Puertos */
import { EVENT_PUBLISHER } from './ports/event-publisher.port';

/** Adaptadores */
import { RabbitMQEventPublisher } from './infrastructure/adpaters/rabbitmq-event-publisher.adapter';

@Module({
  imports: [
    ConfigModule,
    RabbitMQModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>(
          'RABBITMQ_URI',
          'amqp://guest:guest@localhost:5672',
        ),
        exchanges: [
          {
            name: config.get<string>('RABBITMQ_EXCHANGE', 'shipments'),
            type: 'topic',
          },
        ],
        connectionInitOptions: {
          wait: false,
          timeout: 5000,
        },
        reconnectTimeInSeconds: 5,
      }),
    }),
  ],
  providers: [
    {
      provide: EVENT_PUBLISHER,
      useFactory: (amqp: AmqpConnection, config: ConfigService) => {
        return new RabbitMQEventPublisher(amqp, config);
      },
      inject: [AmqpConnection, ConfigService],
    },
  ],
  exports: [EVENT_PUBLISHER, RabbitMQModule],
})
export class MessagingModule {}
