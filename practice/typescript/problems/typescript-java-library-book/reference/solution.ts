export class LibraryBook {
  private available = true;

  isAvailable(): boolean {
    return this.available;
  }

  borrow(): boolean {
    if (!this.available) {
      return false;
    }
    this.available = false;
    return true;
  }

  giveBack(): void {
    this.available = true;
  }
}
