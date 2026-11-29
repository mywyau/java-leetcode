class Checks extends PracticeChecks {
    public static void main(String[] args) {
        anyInts(ints(4, 7), new Solution().topKFrequent(ints(4, 1, 7, 4, 7, 4), 2));
        anyInts(ints(-3), new Solution().topKFrequent(ints(-3), 1));
    }
}
