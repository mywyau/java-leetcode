class Solution {
    public int countHalvings(int number) {
        int halvings = 0;
        while (number > 1) {
            number /= 2;
            halvings++;
        }
        return halvings;
    }
}
