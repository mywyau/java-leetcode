class Solution {
    public String[] createLabels(int[] orderIds) {
        String[] labels = new String[orderIds.length];
        for (int index = 0; index < orderIds.length; index++) {
            labels[index] = "Label for " + orderIds[index];
        }
        return labels;
    }
}
