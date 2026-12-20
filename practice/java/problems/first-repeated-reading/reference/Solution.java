import java.util.HashSet;

class Solution {
    public Integer firstRepeat(int[] readings) {
        HashSet<Integer> seen = new HashSet<>();
        for (int value : readings) {
            if (!seen.add(value)) {
                return value;
            }
        }
        return null;
    }
}
