export class Solution {
  applyEdits(commands: string[]): string {
    const edits: string[] = [];
    for (const command of commands) {
      if (command === "undo") {
        edits.pop();
      } else {
        edits.push(command);
      }
    }
    return edits.join("");
  }
}
