class Counter {
    private int total;

    public Counter(int start) {
        total = start;
    }

    public void add(int change) {
        total += change;
    }

    public int value() {
        return total;
    }
}
