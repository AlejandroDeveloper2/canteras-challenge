export enum CustomerRole {
  ADMIN = 'ADMIN',
  SENDER = 'SENDER',
}

export class Customer {
  constructor(
    public readonly id: string,
    public name: string,
    public readonly email: string,
    public password: string,
    public role: CustomerRole,
    public isActive: boolean,
    public address: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  updateName(name: string): void {
    this.name = name;
  }

  updateRole(role: CustomerRole): void {
    this.role = role;
  }

  deactivate(): void {
    this.isActive = false;
  }
}
