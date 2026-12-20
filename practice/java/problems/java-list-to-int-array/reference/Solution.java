import java.util.List;

class Solution {
    public int[] toArray(List<Integer> numbers) {
        int[] result = new int[numbers.size()];
        int index = 0;
        for (int number : numbers) {
            result[index++] = number;
        }
        return result;
    }
}
