class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(7, new Solution().leastInterval("AAABB".toCharArray(), 2));
        expect(4, new Solution().leastInterval("AABB".toCharArray(), 1));
    }
}
