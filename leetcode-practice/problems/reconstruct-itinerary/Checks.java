class Checks extends PracticeChecks {
    public static void main(String[] args) {
        expect(list("JFK", "NRT", "JFK", "KUL"), new Solution()
                .findItinerary(list(list("JFK", "KUL"), list("JFK", "NRT"), list("NRT", "JFK"))));
        expect(list("JFK", "LAX"), new Solution().findItinerary(list(list("JFK", "LAX"))));
    }
}
