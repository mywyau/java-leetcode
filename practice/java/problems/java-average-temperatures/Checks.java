class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Solution solution = new Solution();
        near(0.0, solution.average(new float[]{}));
        near(19.25, solution.average(new float[]{18.25f, 19.5f, 20.0f}));
        near(-0.375, solution.average(new float[]{-1.5f, 0.75f}));
        near(0.5, solution.average(new float[]{0.0f, 1.0f}));
        near(1.0, solution.average(new float[]{1.0f}));
        near((double) Float.MAX_VALUE, solution.average(new float[]{Float.MAX_VALUE, Float.MAX_VALUE}));
    }
}
