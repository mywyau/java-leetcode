export const recursionQuestions = [
  {
    title: "Count all tree nodes",
    context: "The binary tree has n nodes. Accessing either child takes constant time.",
    code: `int size(Node node) {
    if (node == null) return 0;
    return 1 + size(node.left) + size(node.right);
}`,
    prompt: "What is the running time?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(2ⁿ)"],
    answer: "O(n)",
    explanation: "Every real node contributes one addition to the count, and every missing child causes constant work. Each node is processed once regardless of tree shape.",
  },
  {
    title: "Measure stack depth in a balanced tree",
    context: "The balanced binary tree has n nodes and height proportional to log n.",
    code: `int height(Node node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}`,
    prompt: "How much auxiliary space does the recursion use at its deepest point?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    answer: "O(log n)",
    explanation: "The two children are processed one after the other. The live frames describe a single root-to-leaf path, whose length grows logarithmically.",
  },
  {
    title: "Recurse down a skewed tree",
    context: "The tree contains n nodes in a chain, with only one child at each level.",
    code: `int height(Node node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}`,
    prompt: "What is the auxiliary space used by the call stack?",
    options: ["O(log n)", "O(1)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "A chain has one node per level. Each call stays on the stack until its child's height is known, so the maximum depth grows with n.",
  },
  {
    title: "Reduce a range by dividing it in half",
    context: "The initial range covers all n elements of a nonempty array. Integer index arithmetic and array access are constant-time operations.",
    code: `long sumRange(int[] a, int start, int end) {
    if (end - start == 1) return a[start];
    int middle = start + (end - start) / 2;
    return sumRange(a, start, middle) + sumRange(a, middle, end);
}`,
    prompt: "What is the running time of the full computation?",
    options: ["O(log n)", "O(n log n)", "O(2ⁿ)", "O(n)"],
    answer: "O(n)",
    explanation: "The n leaves read one array element each. Each internal call combines two results with one addition, and the balanced call tree contains a linear number of nodes.",
  },
  {
    title: "Scan every split before recursing",
    context: "The initial range contains n entries. Each call visits its full range before dividing it into two halves.",
    code: `long scanAndSplit(int[] a, int start, int end) {
    if (end - start <= 1) return 0;
    long sum = 0;
    for (int i = start; i < end; i++) sum += a[i];
    int middle = start + (end - start) / 2;
    return sum + scanAndSplit(a, start, middle) + scanAndSplit(a, middle, end);
}`,
    prompt: "What is the total running time?",
    options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(n log n)",
    explanation: "The ranges at any full level are disjoint and cover n entries in total. Halving creates logarithmically many levels, with linear work per level.",
  },
  {
    title: "Make three calls at half size",
    context: "The initial value n is a power of two. Calls with the same argument are evaluated separately.",
    code: `long work(int size) {
    if (size == 1) return 1;
    int half = size / 2;
    return work(half) + work(half) + work(half);
}`,
    prompt: "What is the running time?",
    options: ["O(n log n)", "O(n^(log₂ 3))", "O(n)", "O(3ⁿ)"],
    answer: "O(n^(log₂ 3))",
    explanation: "The tree has log₂ n branching levels and three children per internal call. It has 3^(log₂ n) leaves, which is the same as n^(log₂ 3).",
  },
  {
    title: "Split into a quarter and three quarters",
    context: "The initial range contains n entries. Each recursive call scans its entire range before splitting it.",
    code: `long unevenSplit(int[] a, int start, int end) {
    int length = end - start;
    if (length < 4) return 0;
    long sum = 0;
    for (int i = start; i < end; i++) sum += a[i];
    int mid = start + length / 4;
    return sum + unevenSplit(a, start, mid) + unevenSplit(a, mid, end);
}`,
    prompt: "What is the total running time?",
    options: ["O(n²)", "O(log n)", "O(n log n)", "O(n)"],
    answer: "O(n log n)",
    explanation: "At each level the ranges together cover at most n elements. Both subranges shrink by a fixed fraction, giving logarithmic depth and linear work at each full level near the root.",
  },
  {
    title: "Shrink by one after a full scan",
    context: "The initial value of limit is n and values has at least n entries.",
    code: `long scanPrefix(int[] values, int limit) {
    if (limit == 0) return 0;
    long sum = 0;
    for (int i = 0; i < limit; i++) sum += values[i];
    return sum + scanPrefix(values, limit - 1);
}`,
    prompt: "What is the running time of all recursive calls together?",
    options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(n²)",
    explanation: "The scans read n entries, then n − 1, and continue down to one. Adding those scan lengths gives n(n + 1)/2.",
  },
  {
    title: "Reuse Fibonacci subproblems",
    context: "The arrays start empty, with room for indices 0 through n. A cached result is returned in constant time.",
    code: `long fib(int n, long[] memo, boolean[] seen) {
    if (n < 2) return n;
    if (seen[n]) return memo[n];
    memo[n] = fib(n - 1, memo, seen) + fib(n - 2, memo, seen);
    seen[n] = true;
    return memo[n];
}`,
    prompt: "What is the running time of computing fib(n, memo, seen)?",
    options: ["O(n)", "O(2ⁿ)", "O(log n)", "O(n²)"],
    answer: "O(n)",
    explanation: "Every index above the base cases is filled at most once. Each fill does two lookups or recursive calls, and repeated requests return the cached result.",
  },
  {
    title: "Keep only the last two Fibonacci values",
    context: "The method iterates up to the nonnegative input n. Count the additional working memory.",
    code: `long fib(int n) {
    long previous = 0;
    long current = 1;
    for (int i = 0; i < n; i++) {
        long next = previous + current;
        previous = current;
        current = next;
    }
    return previous;
}`,
    prompt: "How much auxiliary space does it use?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
    answer: "O(1)",
    explanation: "The iteration keeps two consecutive values, a temporary value, and the index. Each step overwrites the previous state.",
  },
  {
    title: "Generate strings over three letters",
    context: "The method fills n slots in a shared character buffer. Each finished buffer is copied into a new String.",
    code: `void generate(char[] buffer, int i, List<String> output) {
    if (i == buffer.length) {
        output.add(new String(buffer));
        return;
    }
    for (char letter = 'A'; letter <= 'C'; letter++) {
        buffer[i] = letter;
        generate(buffer, i + 1, output);
    }
}`,
    prompt: "What is the running time including creation of all output strings?",
    options: ["O(3ⁿ)", "O(n³)", "O(n × 3ⁿ)", "O(n × 2ⁿ)"],
    answer: "O(n × 3ⁿ)",
    explanation: "There are three choices per slot, producing 3ⁿ strings. Copying each length-n string contributes another factor of n.",
  },
  {
    title: "Visit all subsets without saving them",
    context: "The boolean array contains n decision slots. It is reused for both recursive branches. Each complete decision vector contributes a single tally.",
    code: `long tally(boolean[] included, int i) {
    if (i == included.length) return 1;
    included[i] = false;
    long without = tally(included, i + 1);
    included[i] = true;
    return without + tally(included, i + 1);
}`,
    prompt: "What is the maximum auxiliary stack space?",
    options: ["O(2ⁿ)", "O(1)", "O(n log n)", "O(n)"],
    answer: "O(n)",
    explanation: "Each recursive step moves to the next slot. Both choices create many total calls, while only one chain of n + 1 calls can be live at a time.",
  },
  {
    title: "Emit every permutation of an array",
    context: "The array has n distinct values. Swapping two entries takes constant time, and the output list grows amortised.",
    code: `void permutations(int[] values, int position, List<int[]> output) {
    if (position == values.length) {
        output.add(values.clone());
        return;
    }
    for (int i = position; i < values.length; i++) {
        swap(values, position, i);
        permutations(values, position + 1, output);
        swap(values, position, i);
    }
}`,
    prompt: "What is the running time including the output copies?",
    options: ["O(n × n!)", "O(n!)", "O(n × 2ⁿ)", "O(n³)"],
    answer: "O(n × n!)",
    explanation: "There are n choices for the first position, then n − 1, continuing to one. The resulting n! permutations each require a copy of all n values.",
  },
  {
    title: "Locate the first true value",
    context: "An array of n booleans has a false prefix followed by a true suffix. Either part can be empty.",
    code: `int firstTrue(boolean[] values) {
    int low = 0;
    int high = values.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (values[mid]) high = mid;
        else low = mid + 1;
    }
    return low;
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    answer: "O(log n)",
    explanation: "A midpoint tells us which half contains the boundary. The remaining interval shrinks by about half each time, even when the answer lies at an endpoint.",
  },
  {
    title: "Binary-search an answer with a full scan",
    context: "The n values are between 0 and C, with C ≥ 2. Each countGreater call scans all n values.",
    code: `int lowestThreshold(int[] values, int C, int allowed) {
    int low = 0;
    int high = C;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (countGreater(values, mid) <= allowed) high = mid;
        else low = mid + 1;
    }
    return low;
}`,
    prompt: "What is the worst-case time for the entire search?",
    options: ["O(n + log C)", "O(C log n)", "O(n log C)", "O(n × C)"],
    answer: "O(n log C)",
    explanation: "The search halves a numeric interval of size about C. Each of its logarithmically many rounds performs a full scan of n values.",
  },
  {
    title: "Find a nearby value by doubling the bound",
    context: "The sorted array has distinct values. The target exists at zero-based index p, with p ≥ 2. The helper binary-searches the selected interval.",
    code: `int exponentialFind(int[] values, int target) {
    long bound = 1;
    while (bound < values.length && values[(int) bound] < target) {
        bound *= 2;
    }
    int end = (int) Math.min(bound, values.length - 1);
    return binaryFind(values, target, (int) (bound / 2), end);
}`,
    prompt: "What is the running time in terms of p?",
    options: ["O(p)", "O(p log p)", "O(log log p)", "O(log p)"],
    answer: "O(log p)",
    explanation: "Doubling takes logarithmically many probes to bracket p. The interval's final size is proportional to p, so the binary search is logarithmic too.",
  },
  {
    title: "Search for a rotation boundary with duplicates",
    context: "The nonempty rotated sorted array has n entries and may contain duplicates.",
    code: `int minimum(int[] values) {
    int left = 0;
    int right = values.length - 1;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (values[mid] < values[right]) right = mid;
        else if (values[mid] > values[right]) left = mid + 1;
        else right--;
    }
    return values[left];
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    answer: "O(n)",
    explanation: "Different midpoint and endpoint values can discard half the range. If all values are equal, each iteration discards just one entry.",
  },
  {
    title: "List all matching values after a binary search",
    context: "The sorted input has n entries and k matches. lowerBound uses binary search to find the first index whose value is at least target.",
    code: `void visitMatches(int[] values, int target) {
    int i = lowerBound(values, target);
    while (i < values.length && values[i] == target) {
        visit(i);
        i++;
    }
}`,
    prompt: "What is the running time including iteration over the matches?",
    options: ["O(k log n)", "O(log n + k)", "O(log n)", "O(n × k)"],
    answer: "O(log n + k)",
    explanation: "The first search costs logarithmic time. All matching values are contiguous, so the method visits the k matches in a single scan.",
  },
  {
    title: "Reverse a string with recursive copying",
    context: "The input has n characters. Substring copies its requested characters, and concatenation copies both parts into a new string.",
    code: `String reverse(String text) {
    if (text.length() <= 1) return text;
    return reverse(text.substring(1)) + text.charAt(0);
}`,
    prompt: "What is the running time?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
    answer: "O(n²)",
    explanation: "The recursion handles prefixes or suffixes of every length down to one. Copying strings of those lengths sums to quadratic character work.",
  },
  {
    title: "Recurse on a copied half",
    context: "The nonempty input array has n elements. Each call copies its left half and makes one recursive call.",
    code: `int first(int[] values) {
    if (values.length == 1) return values[0];
    return first(Arrays.copyOfRange(values, 0, values.length / 2));
}`,
    prompt: "What is the running time including all copies?",
    options: ["O(log n)", "O(n log n)", "O(n²)", "O(n)"],
    answer: "O(n)",
    explanation: "Although the number of calls is logarithmic, their copies cost about n/2 + n/4 + … operations. This geometric sum is linear.",
  },
];
