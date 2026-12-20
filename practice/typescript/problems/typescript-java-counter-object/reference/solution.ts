export class Counter {
  private total: number;

  constructor(start: number) {
    this.total = start;
  }

  add(change: number): void {
    this.total += change;
  }

  value(): number {
    return this.total;
  }
}
