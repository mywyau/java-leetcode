class Checks extends PracticeChecks {
    public static void main(String[] args) {
        TimeMap map = new TimeMap();
        map.set("x", "a", 2);
        map.set("x", "b", 6);
        expect("a", map.get("x", 5));
        expect("b", map.get("x", 6));
        expect("", map.get("x", 1));
        expect("", map.get("y", 8));
    }
}
