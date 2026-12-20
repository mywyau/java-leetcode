import java.util.Arrays;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int unreachable = amount + 1;
        int[] best = new int[amount + 1];
        Arrays.fill(best, unreachable);
        best[0] = 0;
        for (int total = 1; total <= amount; total++) {
            for (int coin : coins) {
                if (coin <= total) {
                    best[total] = Math.min(best[total], best[total - coin] + 1);
                }
            }
        }
        return best[amount] == unreachable ? -1 : best[amount];
    }
}
