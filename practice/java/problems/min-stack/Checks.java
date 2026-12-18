class Checks extends PracticeChecks {
    public static void main(String[] args) {
        MinStack stack = new MinStack();
        stack.push(5);
        stack.push(2);
        stack.push(2);
        stack.pop();
        expect(2, stack.getMin());
        stack.pop();
        expect(5, stack.top());
        expect(5, stack.getMin());
    }
}
