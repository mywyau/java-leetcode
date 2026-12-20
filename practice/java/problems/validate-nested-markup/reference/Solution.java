import java.util.ArrayDeque;

class Solution {
    public boolean hasValidNesting(String[] tokens) {
        ArrayDeque<String> opened = new ArrayDeque<>();
        for (String token : tokens) {
            if (token.startsWith("</")) {
                String name = token.substring(2, token.length() - 1);
                if (!name.equals(opened.pollLast())) {
                    return false;
                }
            } else {
                opened.addLast(token.substring(1, token.length() - 1));
            }
        }
        return opened.isEmpty();
    }
}
