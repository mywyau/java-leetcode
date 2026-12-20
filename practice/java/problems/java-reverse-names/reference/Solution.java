import java.util.ArrayList;
import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<String> reverseNames(String[] names) {
        List<String> reversed = new ArrayList<>();
        for (int index = names.length - 1; index >= 0; index--) {
            reversed.add(names[index]);
        }
        return reversed;
    }
}
