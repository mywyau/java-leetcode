class Solution {
    public int parsePort(String text, int fallback) {
        String digits = text.replaceAll("^\\s+|\\s+$", "");
        if (!digits.matches("[0-9]+")) {
            return fallback;
        }
        try {
            int port = Integer.parseInt(digits);
            return port >= 1 && port <= 65535 ? port : fallback;
        } catch (NumberFormatException error) {
            return fallback;
        }
    }
}
