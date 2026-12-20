import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        collect(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void collect(int[] nums, int start, List<Integer> path, List<List<Integer>> result) {
        result.add(new ArrayList<>(path));
        for (int index = start; index < nums.length; index++) {
            path.add(nums[index]);
            collect(nums, index + 1, path, result);
            path.removeLast();
        }
    }
}
