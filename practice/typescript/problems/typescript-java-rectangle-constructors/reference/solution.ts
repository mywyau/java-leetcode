export class Rectangle {
  private readonly height: number;

  constructor(private readonly width: number, height: number | null = null) {
    this.height = height ?? width;
  }

  area(): number {
    return this.width * this.height;
  }
}
