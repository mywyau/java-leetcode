class Checks extends PracticeChecks {
    public static void main(String[] args) {
        Rectangle wide = new Rectangle(3, 4);
        Rectangle square = new Rectangle(5);
        expect(12, wide.area());
        expect(25, square.area());
        expect(1, new Rectangle(1).area());
        expect(7, new Rectangle(7, 1).area());
        expect(12, wide.area());
    }
}
