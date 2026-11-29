import java.util.Arrays;

class Checks {
    public static void main(String[] args) {
        int[] nums = {-5, 0, 4, 9, 12};
        check(nums, 9, 3);
        check(nums, -5, 0);
        check(nums, 12, 4);
        check(nums, 3, -1);
        check(new int[] {1, 2}, 2, 1);
        check(new int[] {7}, 8, -1);
        check(new int[] {7}, 7, 0);
    }

    private static void check(int[] nums, int target, int expected) {
        int actual = new Solution().search(nums.clone(), target);
        if (actual != expected) {
            throw new AssertionError("For " + Arrays.toString(nums) + " and target " + target
                    + ", expected " + expected + ", got " + actual);
        }
    }
}
