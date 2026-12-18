class Checks extends PracticeChecks {
    public static void main(String[] args) {
        MedianFinder stream = new MedianFinder();
        stream.addNum(-2);
        stream.addNum(4);
        expect(1.0, stream.findMedian());
        stream.addNum(3);
        expect(3.0, stream.findMedian());
    }
}
