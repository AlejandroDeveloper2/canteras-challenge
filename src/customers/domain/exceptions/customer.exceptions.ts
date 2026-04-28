export class EmailAlreadyExistsException extends Error {
  constructor(email: string) {
    super(`Email ${email} already exists`);
    this.name = 'EmailAlreadyExistsException';
  }
}

export class CustomerNotFoundException extends Error {
  constructor(id: string) {
    super(`Customer with ID ${id} not found`);
    this.name = 'CustomerNotFoundException';
  }
}
