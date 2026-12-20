class LibraryBook {
    private boolean available = true;

    public LibraryBook() {}

    public boolean isAvailable() {
        return available;
    }

    public boolean borrow() {
        if (!available) {
            return false;
        }
        available = false;
        return true;
    }

    public void giveBack() {
        available = true;
    }
}
