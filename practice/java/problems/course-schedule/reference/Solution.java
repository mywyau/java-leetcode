import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> dependants = new ArrayList<>();
        int[] remaining = new int[numCourses];
        for (int course = 0; course < numCourses; course++) {
            dependants.add(new ArrayList<>());
        }
        for (int[] pair : prerequisites) {
            int course = pair[0];
            int prerequisite = pair[1];
            dependants.get(prerequisite).add(course);
            remaining[course]++;
        }

        ArrayDeque<Integer> ready = new ArrayDeque<>();
        for (int course = 0; course < numCourses; course++) {
            if (remaining[course] == 0) {
                ready.addLast(course);
            }
        }

        int finished = 0;
        while (!ready.isEmpty()) {
            int prerequisite = ready.removeFirst();
            finished++;
            for (int course : dependants.get(prerequisite)) {
                remaining[course]--;
                if (remaining[course] == 0) {
                    ready.addLast(course);
                }
            }
        }
        return finished == numCourses;
    }
}
