import java.util.HashMap;
import java.util.Map;

class Solution {
    public Map<Integer, String> indexLabels(int[] orderIds, String[] labels) {
        Map<Integer, String> byId = new HashMap<>();
        for (int index = 0; index < orderIds.length; index++) {
            byId.put(orderIds[index], labels[index]);
        }
        return byId;
    }
}
