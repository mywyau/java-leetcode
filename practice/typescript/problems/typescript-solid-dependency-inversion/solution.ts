export interface PaymentGateway {
  charge(amountInCents: number): boolean;
}

export class CardGateway implements PaymentGateway {
  charge(amountInCents: number): boolean {
    return amountInCents > 0;
  }
}

export class Checkout {
  private readonly gateway = new CardGateway();

  constructor(gateway: PaymentGateway) {}

  pay(amountInCents: number): boolean {
    return this.gateway.charge(amountInCents);
  }
}
