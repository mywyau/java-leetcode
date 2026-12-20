class Solution {
    public int countDigits(int number) {
        int digits = 0;
        do {
            number /= 10;
            digits++;
        } while (number != 0);
        return digits;
    }
}
