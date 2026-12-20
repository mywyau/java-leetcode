class Solution {
    public String band(int score) {
        if (score >= 70) {
            return "pass";
        }
        if (score >= 50) {
            return "retry";
        }
        return "review";
    }
}
