export interface Discount {
  amountOff(subtotalInCents: number): number;
}

export class NoDiscount implements Discount {
  amountOff(_subtotalInCents: number): number {
    return 0;
  }
}

export class TenPercentDiscount implements Discount {
  amountOff(subtotalInCents: number): number {
    return Math.floor(subtotalInCents / 10);
  }
}

export class LoyaltyDiscount implements Discount {
  amountOff(subtotalInCents: number): number {
    return Math.min(200, subtotalInCents);
  }
}

export class PriceCalculator {
  total(subtotalInCents: number, discount: Discount): number {
    return subtotalInCents - discount.amountOff(subtotalInCents);
  }
}
