export const loopQuestions = [
  {
    title: "Read a fixed sample",
    context: "The array contains at least five scores. Its full length is n.",
    code: `int sampleTotal(int[] scores) {
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += scores[i];
    return sum;
}`,
    prompt: "What is the running time as n grows?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(1)",
    explanation: "The loop always reads five entries. The work stays the same as the full array grows.",
  },
  {
    title: "Visit every third item",
    context: "The array has n entries.",
    code: `int sampleTotal(int[] values) {
    int total = 0;
    for (int i = 0; i < values.length; i += 3) {
        total += values[i];
    }
    return total;
}`,
    prompt: "What is the running time?",
    options: ["O(log n)", "O(n)", "O(1)", "O(√n)"],
    answer: "O(n)",
    explanation: "The loop visits about n/3 entries. Dividing the work by the fixed number three leaves linear growth.",
  },
  {
    title: "Count squares below a limit",
    context: "The positive integer limit is n. Count the loop iterations as n grows.",
    code: `int countSquares(int limit) {
    int count = 0;
    for (long i = 1; i * i <= limit; i++) count++;
    return count;
}`,
    prompt: "What is the running time?",
    options: ["O(log n)", "O(n)", "O(√n)", "O(n²)"],
    answer: "O(√n)",
    explanation: "The last included i is the largest integer whose square is at most n. There are floor(√n) iterations.",
  },
  {
    title: "Count cubes below a limit",
    context: "The positive integer limit is n.",
    code: `int countCubes(int limit) {
    int count = 0;
    for (long i = 1; i * i * i <= limit; i++) count++;
    return count;
}`,
    prompt: "What is the running time?",
    options: ["O(√n)", "O(log n)", "O(n)", "O(∛n)"],
    answer: "O(∛n)",
    explanation: "The loop stops once i cubed exceeds n. Multiplying the limit by eight roughly doubles the number of iterations.",
  },
  {
    title: "Multiply the step by three",
    context: "The upper limit n is a positive integer.",
    code: `int scales(int n) {
    int count = 0;
    for (long scale = 1; scale <= n; scale *= 3) count++;
    return count;
}`,
    prompt: "What is the running time?",
    options: ["O(log n)", "O(n)", "O(√n)", "O(n log n)"],
    answer: "O(log n)",
    explanation: "After k steps the scale is 3ᵏ. It takes about log₃ n steps to reach n. The fixed base changes only a constant factor.",
  },
  {
    title: "Scan shrinking prefixes",
    context: "The array has n entries. Each pass scans the first limit entries, then halves limit.",
    code: `long sumPrefixes(int[] values) {
    long sum = 0;
    for (int limit = values.length; limit > 0; limit /= 2) {
        for (int i = 0; i < limit; i++) sum += values[i];
    }
    return sum;
}`,
    prompt: "What is the running time across all passes?",
    options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"],
    answer: "O(n)",
    explanation: "The first pass alone does n additions. All remaining passes add at most n/2 + n/4 + … more, so the total is less than 2n.",
  },
  {
    title: "Keep the inner index between passes",
    context: "The sorted arrays have n and m entries, both positive. The cursor begins at zero and persists across the outer loop.",
    code: `long smallerPairs(int[] left, int[] right) {
    int cursor = 0;
    long pairs = 0;
    for (int value : left) {
        while (cursor < right.length && right[cursor] < value) {
            cursor++;
        }
        pairs += cursor;
    }
    return pairs;
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(n × m)", "O(n log m)", "O(n + m)", "O(m)"],
    answer: "O(n + m)",
    explanation: "The outer loop handles n values. The cursor can advance at most m times over all those values combined. Each advance consumes an entry permanently.",
  },
  {
    title: "Compare only nearby entries",
    context: "The array has n entries. For each index, the method checks up to eight earlier entries.",
    code: `int countNearbyMatches(int[] values) {
    int matches = 0;
    for (int i = 0; i < values.length; i++) {
        for (int j = Math.max(0, i - 8); j < i; j++) {
            if (values[i] == values[j]) matches++;
        }
    }
    return matches;
}`,
    prompt: "What is the running time?",
    options: ["O(n²)", "O(n log n)", "O(1)", "O(n)"],
    answer: "O(n)",
    explanation: "The inner loop has a fixed cap of eight comparisons. The n outer iterations therefore do at most 8n comparisons.",
  },
  {
    title: "Visit the multiples of every stride",
    context: "The positive bound is n. The outer loop tries every stride from 1 through n.",
    code: `long visitMultiples(int n) {
    long visits = 0;
    for (long stride = 1; stride <= n; stride++) {
        for (long position = stride; position <= n; position += stride) {
            visits++;
        }
    }
    return visits;
}`,
    prompt: "What is the running time?",
    options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(n log n)",
    explanation: "Stride s contributes floor(n/s) visits. Adding these gives work proportional to n times the harmonic sum 1 + 1/2 + … + 1/n, which grows logarithmically.",
  },
  {
    title: "Add the main diagonal",
    context: "The square matrix has n rows and n columns.",
    code: `long diagonal(int[][] grid) {
    long sum = 0;
    for (int i = 0; i < grid.length; i++) sum += grid[i][i];
    return sum;
}`,
    prompt: "What is the running time in terms of n?",
    options: ["O(n²)", "O(n)", "O(1)", "O(log n)"],
    answer: "O(n)",
    explanation: "The matrix contains n² cells, and the loop reads only the n cells where the row and column indices agree.",
  },
  {
    title: "Visit each triple once",
    context: "The array has n entries. A triple uses three distinct indices in ascending order.",
    code: `long countTriples(int[] values) {
    long triples = 0;
    for (int i = 0; i < values.length; i++) {
        for (int j = i + 1; j < values.length; j++) {
            for (int k = j + 1; k < values.length; k++) triples++;
        }
    }
    return triples;
}`,
    prompt: "What is the running time?",
    options: ["O(n²)", "O(n log n)", "O(n³)", "O(2ⁿ)"],
    answer: "O(n³)",
    explanation: "The loop visits n(n − 1)(n − 2)/6 triples. Ordering the indices removes duplicates while leaving a cubic leading term.",
  },
  {
    title: "Read a requested prefix",
    context: "There are n entries, and 1 ≤ k ≤ n. Only the first k entries are requested.",
    code: `int prefixTotal(int[] values, int k) {
    int sum = 0;
    for (int i = 0; i < k; i++) sum += values[i];
    return sum;
}`,
    prompt: "What is the tightest running-time bound?",
    options: ["O(n)", "O(log k)", "O(n × k)", "O(k)"],
    answer: "O(k)",
    explanation: "The method performs exactly k additions, regardless of the array's remaining length. The bound in terms of k captures short requests.",
  },
  {
    title: "Process fixed-width batches",
    context: "The array has n entries. A batch visits up to 64 entries, with a shorter final batch if needed.",
    code: `long batchedSum(int[] values) {
    long sum = 0;
    for (int start = 0; start < values.length; start += 64) {
        int end = Math.min(start + 64, values.length);
        for (int i = start; i < end; i++) sum += values[i];
    }
    return sum;
}`,
    prompt: "What is the running time across all batches?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    answer: "O(n)",
    explanation: "The batches cover disjoint parts of the array. Every entry participates in one addition across the entire run.",
  },
  {
    title: "Recompute every sliding-window total",
    context: "The array has n entries, and 1 ≤ k ≤ n. The method visits every contiguous window of length k.",
    code: `long allWindowTotals(int[] values, int k) {
    long total = 0;
    for (int start = 0; start <= values.length - k; start++) {
        for (int j = start; j < start + k; j++) total += values[j];
    }
    return total;
}`,
    prompt: "Which running-time bound accounts for both the window width and the number of windows?",
    options: ["O(n − k + 1)", "O((n − k + 1) × k)", "O(n + k)", "O(k)"],
    answer: "O((n − k + 1) × k)",
    explanation: "There are n − k + 1 starting positions. Each window rereads k values. A window as wide as the input produces just one full scan.",
  },
  {
    title: "Answer several range queries",
    context: "There are n scores and q valid inclusive ranges. Each range stores its two endpoints.",
    code: `long totalOfRanges(int[] scores, int[][] ranges) {
    long[] prefix = new long[scores.length + 1];
    for (int i = 0; i < scores.length; i++) {
        prefix[i + 1] = prefix[i] + scores[i];
    }
    long total = 0;
    for (int[] range : ranges) {
        total += prefix[range[1] + 1] - prefix[range[0]];
    }
    return total;
}`,
    prompt: "What is the running time including prefix construction and all queries?",
    options: ["O(n × q)", "O(q log n)", "O(n + q)", "O(n²)"],
    answer: "O(n + q)",
    explanation: "One scan builds the prefix sums in linear time. Subtracting two prefix sums answers each query in constant time, regardless of its width.",
  },
  {
    title: "Double the threshold and rescan",
    context: "The array contains n entries. The threshold doubles after each complete scan.",
    code: `long countBelowThresholds(int[] values) {
    long count = 0;
    for (long threshold = 1; threshold <= values.length; threshold *= 2) {
        for (int value : values) {
            if (value < threshold) count++;
        }
    }
    return count;
}`,
    prompt: "What is the running time?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(n log n)"],
    answer: "O(n log n)",
    explanation: "There are logarithmically many thresholds. The inner loop still reads all n entries at each threshold, so the costs multiply.",
  },
  {
    title: "Compare the shared prefix",
    context: "The two strings have lengths n and m. Character access takes constant time.",
    code: `int commonPrefix(String a, String b) {
    int length = 0;
    int limit = Math.min(a.length(), b.length());
    while (length < limit && a.charAt(length) == b.charAt(length)) {
        length++;
    }
    return length;
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(min(n, m))", "O(max(n, m))", "O(n × m)", "O(log(n + m))"],
    answer: "O(min(n, m))",
    explanation: "The loop stops at the shorter length. When the shared prefix is equal, every index up to that point is checked once.",
  },
  {
    title: "Compact an array in place",
    context: "The array has n entries. The method writes nonzero values back into the original array and returns the new length.",
    code: `int removeZeros(int[] values) {
    int write = 0;
    for (int value : values) {
        if (value != 0) values[write++] = value;
    }
    return write;
}`,
    prompt: "How much auxiliary space does it use?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
    answer: "O(1)",
    explanation: "The loop needs a write index and the current value. It reuses the input array for the compacted entries.",
  },
  {
    title: "Start each subarray sum from zero",
    context: "The nonempty array has n entries. The method considers every nonempty contiguous subarray.",
    code: `long maxSubarray(int[] values) {
    long best = Long.MIN_VALUE;
    for (int start = 0; start < values.length; start++) {
        for (int end = start; end < values.length; end++) {
            long sum = 0;
            for (int i = start; i <= end; i++) sum += values[i];
            best = Math.max(best, sum);
        }
    }
    return best;
}`,
    prompt: "What is the running time?",
    options: ["O(n²)", "O(n log n)", "O(n³)", "O(n)"],
    answer: "O(n³)",
    explanation: "There are quadratically many start-and-end pairs, and the method sums each selected range from scratch. The total number of visited elements is n(n + 1)(n + 2)/6.",
  },
  {
    title: "Extend a subarray sum",
    context: "The nonempty array has n entries. For a fixed start, each new end extends the previous sum.",
    code: `long maxSubarray(int[] values) {
    long best = Long.MIN_VALUE;
    for (int start = 0; start < values.length; start++) {
        long sum = 0;
        for (int end = start; end < values.length; end++) {
            sum += values[end];
            best = Math.max(best, sum);
        }
    }
    return best;
}`,
    prompt: "What is the running time?",
    options: ["O(n³)", "O(n)", "O(n log n)", "O(n²)"],
    answer: "O(n²)",
    explanation: "There are n(n + 1)/2 nonempty subarrays. Extending a range costs one addition, so each candidate now takes constant time once its start is fixed.",
  },
];
