export class NameBadge {
  constructor(private readonly name: string) {}

  greeting(): string {
    return "Hi, I'm " + this.name;
  }
}
