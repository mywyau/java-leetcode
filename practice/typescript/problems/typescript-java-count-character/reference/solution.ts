export class Solution {
  countCharacter(text: string, target: string): number {
    let count = 0;
    for (const character of text) {
      if (character === target) {
        count++;
      }
    }
    return count;
  }
}
