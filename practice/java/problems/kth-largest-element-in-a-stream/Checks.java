class Checks extends PracticeChecks {
    public static void main(String[] args) {
        KthLargest stream = new KthLargest(2, ints(3, 5));
        expect(5, stream.add(8));
        expect(5, stream.add(1));
        expect(8, stream.add(9));
    }
}
