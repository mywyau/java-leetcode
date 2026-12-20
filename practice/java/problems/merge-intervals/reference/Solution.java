import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

class Solution {
    public int[][] merge(int[][] intervals) {
        int[][] sorted = intervals.clone();
        Arrays.sort(sorted, Comparator.comparingInt(interval -> interval[0]));
        List<int[]> merged = new ArrayList<>();
        for (int[] interval : sorted) {
            if (merged.isEmpty() || merged.getLast()[1] < interval[0]) {
                merged.add(interval.clone());
            } else {
                int[] last = merged.getLast();
                last[1] = Math.max(last[1], interval[1]);
            }
        }
        return merged.toArray(int[][]::new);
    }
}
