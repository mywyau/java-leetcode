export interface PaymentGateway {
  charge(amountInCents: number): boolean;
}

export class CardGateway implements PaymentGateway {
  charge(amountInCents: number): boolean {
    return amountInCents > 0;
  }
}

export class Checkout {
  constructor(private readonly gateway: PaymentGateway) {}

  pay(amountInCents: number): boolean {
    return this.gateway.charge(amountInCents);
  }
}
