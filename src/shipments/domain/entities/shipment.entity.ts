export enum ShipmentStatus {
  PENDING = 'PENDING',
  DELIVERED = 'DELIVERED',
  IN_CUSTOMS = 'IN_CUSTOMS',
  FAILED = 'FAILED',
}

export enum ShipmentType {
  STANDARD = 'STANDARD',
  EXPRESS = 'EXPRESS',
  INTERNATIONAL = 'INTERNATIONAL',
  THIRD_PARTY_CARRIER = 'THIRD_PARTY_CARRIER',
}

export class Shipment {
  constructor(
    public readonly id: string,
    public readonly trackingNumber: string,
    public readonly senderId: string,
    public readonly recipientId: string,
    public readonly declaredValue: number,
    public shippingCost: number,
    public readonly type: ShipmentType,
    public status: ShipmentStatus,
    public readonly metadata: Record<string, any>,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  updateStatus(newStatus: ShipmentStatus): void {
    this.status = newStatus;
  }

  setShippingCost(cost: number): void {
    this.shippingCost = cost;
  }
}
