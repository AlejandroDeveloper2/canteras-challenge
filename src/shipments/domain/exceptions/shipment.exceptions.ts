export class ShipmentNotFoundException extends Error {
  constructor(id: string) {
    super(`Shipment with ID ${id} not found`);
    this.name = 'ShipmentNotFoundException';
  }
}

export class InvalidShipmentException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidShipmentException';
  }
}
