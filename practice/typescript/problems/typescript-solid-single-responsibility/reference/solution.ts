function totalWithTax(subtotalInCents: number): number {
  return subtotalInCents + Math.floor(subtotalInCents / 10);
}

function formatReceipt(totalInCents: number): string {
  return `Total: ${totalInCents} cents`;
}

export class Checkout {
  constructor(private readonly write: (receipt: string) => void) {}

  complete(subtotalInCents: number): void {
    const totalInCents = totalWithTax(subtotalInCents);
    this.write(formatReceipt(totalInCents));
  }
}
