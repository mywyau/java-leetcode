import java.util.Arrays;

class Checks {
    public static void main(String[] args) {
        check(new int[] {3, 2, 4}, 6);
        check(new int[] {3, 3}, 6);
        check(new int[] {-5, 7, 0, 2}, -3);
        check(new int[] {0, 4, 0}, 0);
    }

    private static void check(int[] nums, int target) {
        int[] result = new Solution().twoSum(nums.clone(), target);
        if (result != null && result.length == 2) {
            int a = result[0];
            int b = result[1];
            if (a >= 0 && a < nums.length && b >= 0 && b < nums.length
                    && a != b && nums[a] + nums[b] == target) {
                return;
            }
        }
        throw new AssertionError("For " + Arrays.toString(nums) + " and target " + target
                + ", expected two distinct indices whose values add to the target, got "
                + Arrays.toString(result));
    }
}
