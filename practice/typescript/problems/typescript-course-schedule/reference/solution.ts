export class Solution {
  canFinish(numCourses: number, prerequisites: number[][]): boolean {
    const dependants: number[][] = Array.from({ length: numCourses }, () => []);
    const remaining = new Array<number>(numCourses).fill(0);
    for (const [course, prerequisite] of prerequisites) {
      dependants[prerequisite].push(course);
      remaining[course]++;
    }

    const ready: number[] = [];
    for (let course = 0; course < numCourses; course++) {
      if (remaining[course] === 0) {
        ready.push(course);
      }
    }
    for (let front = 0; front < ready.length; front++) {
      for (const course of dependants[ready[front]]) {
        remaining[course]--;
        if (remaining[course] === 0) {
          ready.push(course);
        }
      }
    }
    return ready.length === numCourses;
  }
}
