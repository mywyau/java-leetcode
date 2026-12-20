class Solution {
    public int singleNumber(int[] nums) {
        int single = 0;
        for (int value : nums) {
            // Each pair cancels out under XOR.
            single ^= value;
        }
        return single;
    }
}
