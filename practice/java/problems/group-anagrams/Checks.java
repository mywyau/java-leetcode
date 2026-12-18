class Checks extends PracticeChecks {
    public static void main(String[] args) {
        groups(list(list("arc", "car", "arc"), list("tea")),
                new Solution().groupAnagrams(strings("arc", "tea", "car", "arc")));
        groups(list(list("")), new Solution().groupAnagrams(strings("")));
    }
}
