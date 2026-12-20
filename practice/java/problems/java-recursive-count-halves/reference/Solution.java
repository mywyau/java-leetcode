class Solution {
    public int count(int[] numbers, int target) {
        return countRange(numbers, target, 0, numbers.length);
    }

    private int countRange(int[] numbers, int target, int start, int end) {
        if (start == end) {
            return 0;
        }
        if (end - start == 1) {
            return numbers[start] == target ? 1 : 0;
        }

        int middle = start + (end - start) / 2;
        return countRange(numbers, target, start, middle)
            + countRange(numbers, target, middle, end);
    }
}
