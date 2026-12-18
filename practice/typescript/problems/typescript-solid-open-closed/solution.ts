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
    throw new Error("Write the loyalty discount here");
  }
}

export class PriceCalculator {
  total(subtotalInCents: number, discount: Discount): number {
    if (discount instanceof NoDiscount) return subtotalInCents;
    if (discount instanceof TenPercentDiscount) return subtotalInCents - Math.floor(subtotalInCents / 10);
    throw new Error("Unknown discount");
  }
}
