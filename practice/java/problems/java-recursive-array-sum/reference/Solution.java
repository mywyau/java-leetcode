class Solution {
    public long sum(int[] numbers) {
        return sumFrom(numbers, 0);
    }

    private long sumFrom(int[] numbers, int index) {
        if (index == numbers.length) {
            return 0L;
        }
        return numbers[index] + sumFrom(numbers, index + 1);
    }
}
