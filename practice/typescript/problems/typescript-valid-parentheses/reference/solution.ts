export class Solution {
  isValid(s: string): boolean {
    const closingFor = new Map([
      ["(", ")"],
      ["[", "]"],
      ["{", "}"],
    ]);
    const expectedClosings: string[] = [];
    for (const character of s) {
      const closing = closingFor.get(character);
      if (closing !== undefined) {
        expectedClosings.push(closing);
      } else if (expectedClosings.pop() !== character) {
        return false;
      }
    }
    return expectedClosings.length === 0;
  }
}
