class Checks extends PracticeChecks {
    public static void main(String[] args) {
        LibraryBook first = new LibraryBook();
        LibraryBook second = new LibraryBook();
        expect(true, first.isAvailable());
        expect(true, first.borrow());
        expect(false, first.isAvailable());
        expect(false, first.borrow());
        expect(true, second.isAvailable());
        first.giveBack();
        first.giveBack();
        expect(true, first.isAvailable());
        expect(true, first.borrow());
    }
}
