class Checks extends PracticeChecks {
    public static void main(String[] args) {
        near(0.125, new Solution().myPow(2, -3));
        near(9.0, new Solution().myPow(3, 2));
        near(1.0, new Solution().myPow(-1, Integer.MIN_VALUE));
    }
}
