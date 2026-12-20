export class Solution {
  serve(events: string[]): string[] {
    const waiting: string[] = [];
    let front = 0;
    const served: string[] = [];

    for (const event of events) {
      if (event !== "serve") {
        waiting.push(event);
      } else if (front < waiting.length) {
        served.push(waiting[front++]);
      }
    }
    return served;
  }
}
