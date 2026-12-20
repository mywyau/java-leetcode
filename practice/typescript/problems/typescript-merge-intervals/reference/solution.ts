export class Solution {
  merge(intervals: number[][]): number[][] {
    const sorted = [...intervals].sort((left, right) => left[0] - right[0]);
    const merged: number[][] = [];
    for (const interval of sorted) {
      const last = merged.at(-1);
      if (last === undefined || last[1] < interval[0]) {
        merged.push([...interval]);
      } else {
        last[1] = Math.max(last[1], interval[1]);
      }
    }
    return merged;
  }
}
