import java.util.ArrayDeque;

class Solution {
    public boolean isValid(String s) {
        ArrayDeque<Character> expectedClosings = new ArrayDeque<>();
        for (int index = 0; index < s.length(); index++) {
            char character = s.charAt(index);
            switch (character) {
                case '(' -> expectedClosings.push(')');
                case '[' -> expectedClosings.push(']');
                case '{' -> expectedClosings.push('}');
                default -> {
                    if (expectedClosings.isEmpty() || expectedClosings.pop() != character) {
                        return false;
                    }
                }
            }
        }
        return expectedClosings.isEmpty();
    }
}
