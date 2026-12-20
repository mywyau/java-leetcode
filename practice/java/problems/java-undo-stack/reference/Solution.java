import java.util.ArrayDeque;

class Solution {
    public String applyEdits(String[] commands) {
        ArrayDeque<String> edits = new ArrayDeque<>();
        for (String command : commands) {
            if (command.equals("undo")) {
                edits.pollLast();
            } else {
                edits.addLast(command);
            }
        }
        return String.join("", edits);
    }
}
