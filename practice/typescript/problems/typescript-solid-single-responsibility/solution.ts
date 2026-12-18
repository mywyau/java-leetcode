export class Checkout {
  constructor(private readonly write: (receipt: string) => void) {}

  complete(subtotalInCents: number): void {
    const taxInCents = Math.floor(subtotalInCents / 10);
    const totalInCents = subtotalInCents + taxInCents;
    this.write(`Total: ${totalInCents} cents`);
  }
}
