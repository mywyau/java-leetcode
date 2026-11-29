import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

// Shared by the local Checks classes. Learner solutions use only the judge's API.
class PracticeChecks {
    static int[] ints(int... values) {
        return values;
    }

    static String[] strings(String... values) {
        return values;
    }

    static int[][] matrix(int[]... rows) {
        return rows;
    }

    static char[][] chars(String... rows) {
        return Arrays.stream(rows).map(String::toCharArray).toArray(char[][]::new);
    }

    @SafeVarargs
    static <T> List<T> list(T... values) {
        return new ArrayList<>(Arrays.asList(values));
    }

    static void expect(Object expected, Object actual) {
        if (!Objects.deepEquals(expected, actual)) {
            throw new AssertionError("Expected " + display(expected) + ", got " + display(actual));
        }
    }

    private static String display(Object value) {
        String wrapped = Arrays.deepToString(new Object[]{value});
        return wrapped.substring(1, wrapped.length() - 1);
    }

    static void near(double expected, double actual) {
        if (!(Math.abs(expected - actual) <= 1e-9 * Math.max(1.0, Math.abs(expected)))) {
            throw new AssertionError("Expected " + expected + ", got " + actual);
        }
    }

    private static <T> Map<T, Integer> counts(Collection<T> values) {
        Map<T, Integer> result = new HashMap<>();
        for (T value : values) {
            result.merge(value, 1, Integer::sum);
        }
        return result;
    }

    static void anyOrder(List<?> expected, List<?> actual) {
        expect(counts(expected), counts(actual));
    }

    static void groups(List<? extends List<?>> expected, List<? extends List<?>> actual) {
        anyOrder(expected.stream().map(PracticeChecks::counts).toList(),
                 actual.stream().map(PracticeChecks::counts).toList());
    }

    static void anyInts(int[] expected, int[] actual) {
        anyOrder(Arrays.stream(expected).boxed().toList(), Arrays.stream(actual).boxed().toList());
    }

    static void rowsAny(int[][] expected, int[][] actual) {
        anyOrder(Arrays.stream(expected).map(Arrays::toString).toList(),
                 Arrays.stream(actual).map(Arrays::toString).toList());
    }
}
