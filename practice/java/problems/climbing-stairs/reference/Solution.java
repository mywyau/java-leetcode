class Solution {
    public int climbStairs(int n) {
        int previous = 1;
        int current = 1;
        for (int steps = 2; steps <= n; steps++) {
            int next = previous + current;
            previous = current;
            current = next;
        }
        return current;
    }
}
