public class IntArrayExampleRunner {
    static String createLabel(String orderId) {
        return "Label for " + orderId;
    }

    static String createLabel2(String orderId) {
        return "Label2 for " + orderId;
    }

    public static void main(String[] args) {

        int[] numbers = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
        
        String[] firstLabels = new String[numbers.length];
        String[] secondLabels = new String[numbers.length];

        for (int i = 0; i < numbers.length; i++) {
            String orderId = Integer.toString(numbers[i]);
            firstLabels[i] = createLabel(orderId);
            secondLabels[i] = createLabel2(orderId);
        }

        for (String label : firstLabels) {
            System.out.println(label);
        }

        System.out.println();

        for (String label : secondLabels) {
            System.out.println(label);
        }
    }
}
