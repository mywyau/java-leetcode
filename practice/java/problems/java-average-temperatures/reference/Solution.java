class Solution {
    public double average(float[] readings) {
        if (readings.length == 0) {
            return 0.0;
        }
        double total = 0.0;
        for (float reading : readings) {
            total += reading;
        }
        return total / readings.length;
    }
}
