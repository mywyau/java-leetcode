class Solution {
    public int countServes(String[] events) {
        int count = 0;
        for (String event : events) {
            if (event.equals("serve")) {
                count++;
            }
        }
        return count;
    }
}
