class Checks extends PracticeChecks {
    public static void main(String[] args) {
        DetectSquares points = new DetectSquares();
        points.add(ints(0, 1));
        points.add(ints(1, 0));
        points.add(ints(1, 1));
        expect(1, points.count(ints(0, 0)));
        points.add(ints(1, 0));
        expect(2, points.count(ints(0, 0)));
        expect(0, points.count(ints(3, 3)));
    }
}
