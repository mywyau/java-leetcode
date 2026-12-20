class Solution {
    public int maxSubArray(int[] nums) {
        int bestEndingHere = nums[0];
        int bestOverall = nums[0];
        for (int index = 1; index < nums.length; index++) {
            int value = nums[index];
            bestEndingHere = Math.max(value, bestEndingHere + value);
            bestOverall = Math.max(bestOverall, bestEndingHere);
        }
        return bestOverall;
    }
}
