export const algorithmQuestions = [
  {
    title: "Insertion-sort an already sorted array",
    context: "The n input values are already in ascending order. Consider the time spent finding each insertion position.",
    code: `void insertionSort(int[] values) {
    for (int i = 1; i < values.length; i++) {
        int value = values[i];
        int j = i - 1;
        while (j >= 0 && values[j] > value) {
            values[j + 1] = values[j];
            j--;
        }
        values[j + 1] = value;
    }
}`,
    prompt: "What is the best-case running time?",
    options: ["O(n)", "O(n²)", "O(n log n)", "O(1)"],
    answer: "O(n)",
    explanation: "The previous value is already at most the current one. The inner loop stops after its first check on every outer iteration.",
  },
  {
    title: "Insertion-sort a descending array",
    context: "The n input values are distinct and in descending order.",
    code: `void insertionSort(int[] values) {
    for (int i = 1; i < values.length; i++) {
        int value = values[i];
        int j = i - 1;
        while (j >= 0 && values[j] > value) {
            values[j + 1] = values[j];
            j--;
        }
        values[j + 1] = value;
    }
}`,
    prompt: "What is the running time for this input?",
    options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
    answer: "O(n²)",
    explanation: "Each value moves past the entire sorted prefix. The numbers of shifts are 1, 2, and up to n − 1, which sum to quadratic work.",
  },
  {
    title: "Select the next minimum from a sorted input",
    context: "The n values are already sorted. minIndex always scans the whole remaining suffix to find the smallest value.",
    code: `void selectionSort(int[] values) {
    for (int i = 0; i < values.length - 1; i++) {
        int smallest = minIndex(values, i);
        swap(values, i, smallest);
    }
}`,
    prompt: "What is the running time, even on this sorted input?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"],
    answer: "O(n²)",
    explanation: "Every suffix is scanned regardless of where its minimum lies. The scans examine n, n − 1, and so on down to two entries.",
  },
  {
    title: "Sort with a fixed set of local variables",
    context: "Selection sort receives an array of n values. Both minIndex and swap use a fixed number of local variables.",
    code: `void selectionSort(int[] values) {
    for (int i = 0; i < values.length - 1; i++) {
        int smallest = minIndex(values, i);
        swap(values, i, smallest);
    }
}`,
    prompt: "How much auxiliary memory does the sort use?",
    options: ["O(log n)", "O(n)", "O(n²)", "O(1)"],
    answer: "O(1)",
    explanation: "The sort stores a few indices and temporarily holds a value during a swap. Each iteration reuses those variables and arranges the original array in place.",
  },
  {
    title: "Stop a bubble sort after a clean pass",
    context: "The method stops when a full pass performs no swaps. The input contains n values.",
    code: `void bubbleSort(int[] values) {
    for (int end = values.length - 1; end > 0; end--) {
        boolean swapped = false;
        for (int j = 0; j < end; j++) {
            if (values[j] > values[j + 1]) {
                swap(values, j, j + 1);
                swapped = true;
            }
        }
        if (!swapped) return;
    }
}`,
    prompt: "What are the best-case and worst-case running times, in that order?",
    options: ["O(n), O(n²)", "O(1), O(n²)", "O(n), O(n log n)", "O(n²), O(n²)"],
    answer: "O(n), O(n²)",
    explanation: "A sorted array needs one pass to detect that no swaps are needed. A reverse-sorted array requires nearly n passes of successively shorter lengths.",
  },
  {
    title: "Merge two sorted arrays",
    context: "The sorted arrays contain n and m integers. The returned array contains every input element.",
    code: `int[] merge(int[] a, int[] b) {
    int[] output = new int[a.length + b.length];
    int i = 0, j = 0;
    for (int k = 0; k < output.length; k++) {
        if (j == b.length || (i < a.length && a[i] <= b[j])) {
            output[k] = a[i++];
        } else {
            output[k] = b[j++];
        }
    }
    return output;
}`,
    prompt: "What is the total running time?",
    options: ["O(n × m)", "O(n + m)", "O(log(n + m))", "O((n + m) log(n + m))"],
    answer: "O(n + m)",
    explanation: "Each iteration copies one value and advances exactly one input cursor. There are n + m values to copy, even when one array is exhausted early.",
  },
  {
    title: "Reuse one merge-sort buffer",
    context: "The array has n entries. The recursive sort passes the same buffer to every call and splits each range in half.",
    code: `void sort(int[] values) {
    int[] scratch = new int[values.length];
    mergeSortRange(values, scratch, 0, values.length);
}`,
    prompt: "What is the total auxiliary space, including the buffer and call stack?",
    options: ["O(log n)", "O(n log n)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "The buffer contributes n entries. Calls for the two halves run one after the other, so the stack adds only logarithmic space to that one buffer.",
  },
  {
    title: "Pick the last value as a quicksort pivot",
    context: "The n input values are distinct and already ascending. partitionLast scans the current range once and puts the last value at its sorted position.",
    code: `void quicksort(int[] values, int low, int high) {
    if (low >= high) return;
    int pivot = partitionLast(values, low, high);
    quicksort(values, low, pivot - 1);
    quicksort(values, pivot + 1, high);
}`,
    prompt: "What is the running time for this input?",
    options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(n²)",
    explanation: "The last value is the largest every time. One side is empty and the other shrinks by just one, so the partition scans sum to quadratic work.",
  },
  {
    title: "Choose quicksort pivots uniformly at random",
    context: "The array contains n distinct values. Each partition costs linear time in its current range.",
    code: `void quicksort(int[] values, int low, int high, Random random) {
    if (low >= high) return;
    int chosen = low + random.nextInt(high - low + 1);
    int pivot = partition(values, low, high, chosen);
    quicksort(values, low, pivot - 1, random);
    quicksort(values, pivot + 1, high, random);
}`,
    prompt: "What is the expected running time?",
    options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
    answer: "O(n log n)",
    explanation: "A uniformly chosen pivot has a constant chance of being in the middle half. Those pivots shrink both subproblems, giving logarithmic expected work levels with linear total partition work per level on average.",
  },
  {
    title: "Sort by counting bounded values",
    context: "The n input values are integers from 0 through k − 1. The k counters start at zero.",
    code: `void countingSort(int[] values, int k) {
    int[] counts = new int[k];
    for (int value : values) counts[value]++;
    int write = 0;
    for (int value = 0; value < k; value++) {
        for (int copies = counts[value]; copies > 0; copies--) {
            values[write++] = value;
        }
    }
}`,
    prompt: "What is the running time including counting and rebuilding the array?",
    options: ["O(n × k)", "O(n + k)", "O(n log k)", "O(n²)"],
    answer: "O(n + k)",
    explanation: "Counting touches all n values. Rebuilding inspects k counters and writes exactly n entries, so its work also grows as n + k.",
  },
  {
    title: "Sort one digit per radix pass",
    context: "The n keys are represented by d digits in base b. Each pass uses a stable counting sort that takes time proportional to n + b.",
    code: `void radixSort(int[] keys, int digits, int base) {
    for (int digit = 0; digit < digits; digit++) {
        stableCountByDigit(keys, digit, base);
    }
}`,
    prompt: "What is the total running time?",
    options: ["O(n + b + d)", "O(n × bᵈ)", "O(d × (n + b))", "O(n log d)"],
    answer: "O(d × (n + b))",
    explanation: "The method performs one pass per digit. Every pass reads the n keys and sets up b digit buckets, so d multiplies the cost of one pass.",
  },
  {
    title: "Count grid paths with one reusable row",
    context: "The grid has r rows and c columns, both positive. A path moves only right or down.",
    code: `long countPaths(int rows, int columns) {
    long[] counts = new long[columns];
    counts[0] = 1;
    for (int row = 0; row < rows; row++) {
        for (int col = 1; col < columns; col++) {
            counts[col] += counts[col - 1];
        }
    }
    return counts[columns - 1];
}`,
    prompt: "How much auxiliary space does the method use?",
    options: ["O(r × c)", "O(r + c)", "O(1)", "O(c)"],
    answer: "O(c)",
    explanation: "The single row holds counts from the previous row until they are updated in place. Increasing the number of rows only adds iterations.",
  },
  {
    title: "Fill a longest-common-subsequence table",
    context: "The nonempty strings have lengths n and m. Character access takes constant time.",
    code: `int lcs(String a, String b) {
    int[][] lengths = new int[a.length() + 1][b.length() + 1];
    for (int i = 1; i <= a.length(); i++) {
        for (int j = 1; j <= b.length(); j++) {
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                lengths[i][j] = 1 + lengths[i - 1][j - 1];
            } else {
                lengths[i][j] = Math.max(lengths[i - 1][j], lengths[i][j - 1]);
            }
        }
    }
    return lengths[a.length()][b.length()];
}`,
    prompt: "What is the running time to fill the table?",
    options: ["O(n × m)", "O(n + m)", "O(log n + log m)", "O((n + m) log(n + m))"],
    answer: "O(n × m)",
    explanation: "Each cell uses a constant number of previously computed cells. There are n × m non-base cells, one for each pair of prefix lengths.",
  },
  {
    title: "Try every weight capacity",
    context: "There are n items with positive integer weights. The numeric capacity is C ≥ 1. The code intentionally visits every capacity for every item.",
    code: `int bestValue(int[] weights, int[] prices, int capacity) {
    int[] best = new int[capacity + 1];
    for (int i = 0; i < weights.length; i++) {
        for (int c = capacity; c >= 0; c--) {
            if (weights[i] <= c) {
                best[c] = Math.max(best[c], best[c - weights[i]] + prices[i]);
            }
        }
    }
    return best[capacity];
}`,
    prompt: "What is the running time?",
    options: ["O(n + C)", "O(n × C)", "O(n log C)", "O(2ⁿ)"],
    answer: "O(n × C)",
    explanation: "The outer loop considers n items, and the inner loop visits C + 1 capacities for each one. The cost depends on the numeric value of C.",
  },
  {
    title: "Track reachable sums in one array",
    context: "There are n positive integer values and a positive target T. The input array is excluded from the space count.",
    code: `boolean canMake(int[] values, int target) {
    boolean[] seen = new boolean[target + 1];
    seen[0] = true;
    for (int value : values) {
        for (int sum = target; sum >= value; sum--) {
            seen[sum] = seen[sum] | seen[sum - value];
        }
    }
    return seen[target];
}`,
    prompt: "How much auxiliary memory does this subset-sum method use?",
    options: ["O(n × T)", "O(n)", "O(T)", "O(log T)"],
    answer: "O(T)",
    explanation: "The boolean array has T + 1 entries. Reverse traversal lets each value update the same array without needing a separate row for that value.",
  },
  {
    title: "Work upward through a triangle",
    context: "A triangle has n rows. Row r has r + 1 entries for zero-based r. This method stores each subproblem result in its original cell.",
    code: `int minimumPath(int[][] triangle) {
    for (int row = triangle.length - 2; row >= 0; row--) {
        for (int col = 0; col < triangle[row].length; col++) {
            triangle[row][col] += Math.min(
                triangle[row + 1][col], triangle[row + 1][col + 1]);
        }
    }
    return triangle[0][0];
}`,
    prompt: "What is the running time?",
    options: ["O(n)", "O(n log n)", "O(2ⁿ)", "O(n²)"],
    answer: "O(n²)",
    explanation: "Each non-bottom cell is updated once using two values already calculated below it. The visited row lengths add up to 1 + 2 + … + (n − 1).",
  },
  {
    title: "Expand around each palindrome centre",
    context: "The string has n characters. expand checks the characters outside a centre and moves outward while they match.",
    code: `int longestPalindromeLength(String text) {
    int best = 0;
    for (int centre = 0; centre < text.length(); centre++) {
        best = Math.max(best, expand(text, centre, centre));
        best = Math.max(best, expand(text, centre, centre + 1));
    }
    return best;
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(n²)", "O(n)", "O(n log n)", "O(log n)"],
    answer: "O(n²)",
    explanation: "The method considers about 2n centres. In a string of identical characters, a linear number of central positions can each expand a linear distance.",
  },
  {
    title: "Amortise transfers between two stacks",
    context: "A queue starts empty. Enqueue pushes onto incoming, and pop removes the next value. Each stack operation has amortised constant cost.",
    code: `int pop(ArrayDeque<Integer> incoming, ArrayDeque<Integer> outgoing) {
    if (outgoing.isEmpty()) {
        while (!incoming.isEmpty()) outgoing.push(incoming.pop());
    }
    return outgoing.pop();
}`,
    prompt: "What is the amortised time per successful queue operation?",
    options: ["O(log n)", "O(1)", "O(n)", "O(n²)"],
    answer: "O(1)",
    explanation: "Each value enters incoming once, moves to outgoing at most once, and is removed once. An individual transfer can move many values, while the total work stays linear in the operation count.",
  },
  {
    title: "Measure the append that resizes an array",
    context: "The backing array is full at size n. The specific append below must allocate a larger buffer.",
    code: `int[] appendToFull(int[] values, int value) {
    int size = values.length;
    int[] grown = Arrays.copyOf(values, Math.max(1, 2 * size));
    grown[size] = value;
    return grown;
}`,
    prompt: "What is the running time of this single append?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "This append copies all n existing entries before writing the new value. Over many appends that cost is spread out, but this one pays for the whole copy.",
  },
  {
    title: "Find each value's next greater index",
    context: "The array has n entries. The stack contains indices waiting for a strictly greater value to their right.",
    code: `int[] nextGreaterIndex(int[] values) {
    int[] result = new int[values.length];
    Arrays.fill(result, -1);
    ArrayDeque<Integer> waiting = new ArrayDeque<>();
    for (int i = 0; i < values.length; i++) {
        while (!waiting.isEmpty() && values[waiting.peek()] < values[i]) {
            result[waiting.pop()] = i;
        }
        waiting.push(i);
    }
    return result;
}`,
    prompt: "What is the total running time?",
    options: ["O(n²)", "O(n log n)", "O(log n)", "O(n)"],
    answer: "O(n)",
    explanation: "Each index is pushed once and can be popped once. Even a long inner loop consumes indices that cannot be popped again later.",
  },
];
