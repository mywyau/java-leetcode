export interface Payment {
  pay(amountInCents: number): string;
}

export interface RefundablePayment extends Payment {
  refund(amountInCents: number): string;
}

export class CardPayment implements RefundablePayment {
  pay(amountInCents: number): string { return `Card paid ${amountInCents} cents`; }
  refund(amountInCents: number): string { return `Card refunded ${amountInCents} cents`; }
}

export class GiftCardPayment implements RefundablePayment {
  pay(amountInCents: number): string { return `Gift card paid ${amountInCents} cents`; }
  refund(_amountInCents: number): string { throw new Error("Gift cards cannot be refunded"); }
}

export class Checkout {
  pay(payment: Payment, amountInCents: number): string { return payment.pay(amountInCents); }
}

export class RefundDesk {
  refund(payment: RefundablePayment, amountInCents: number): string { return payment.refund(amountInCents); }
}
