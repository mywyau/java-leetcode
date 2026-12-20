class Solution {
    public int[] plusOne(int[] digits) {
        int[] result = digits.clone();
        for (int index = result.length - 1; index >= 0; index--) {
            if (result[index] < 9) {
                result[index]++;
                return result;
            }
            result[index] = 0;
        }
        int[] expanded = new int[digits.length + 1];
        expanded[0] = 1;
        return expanded;
    }
}
