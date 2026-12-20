import java.util.HashMap;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> indexByValue = new HashMap<>();
        for (int index = 0; index < nums.length; index++) {
            Integer partner = indexByValue.get(target - nums[index]);
            if (partner != null) {
                return new int[]{partner, index};
            }
            indexByValue.put(nums[index], index);
        }
        throw new IllegalArgumentException("No pair adds up to the target");
    }
}
