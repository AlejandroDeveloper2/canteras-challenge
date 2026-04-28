export abstract class EventPublisherPort {
  abstract publish<T>(
    topic: string,
    event: T,
    messageIdKey: keyof T,
  ): Promise<void>;
}

export const EVENT_PUBLISHER = 'EventPublisherPort';
