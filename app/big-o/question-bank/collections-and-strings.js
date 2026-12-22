export const collectionQuestions = [
  {
    title: "Read the middle of an ArrayList",
    context: "The list is an ArrayList with n entries and at least one element.",
    code: `int middle(ArrayList<Integer> values) {
    return values.get(values.size() / 2);
}`,
    prompt: "What is the running time of the access?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(1)",
    explanation: "An ArrayList stores references in a backing array. The index picks a slot directly even when it is in the middle of a large list.",
  },
  {
    title: "Read the middle of a linked list",
    context: "The list is a Java LinkedList with n entries and at least one element.",
    code: `int middle(LinkedList<Integer> values) {
    return values.get(values.size() / 2);
}`,
    prompt: "What is the running time of the access?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n²)"],
    answer: "O(n)",
    explanation: "The list can walk from the closer end. The middle is roughly n/2 links from either end, so the walk grows linearly.",
  },
  {
    title: "Use indices to walk a linked list",
    context: "The Java LinkedList has n entries. Each get starts its walk from the nearer end.",
    code: `long indexedSum(LinkedList<Integer> values) {
    long total = 0;
    for (int i = 0; i < values.size(); i++) {
        total += values.get(i);
    }
    return total;
}`,
    prompt: "What is the running time of the whole loop?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: "O(n²)",
    explanation: "A constant fraction of indices are in the middle half of the list. Each of those accesses walks a number of links proportional to n.",
  },
  {
    title: "Remove from the front of an ArrayList",
    context: "The ArrayList starts with n entries. Each removal shifts all entries after the removed slot one position left.",
    code: `long drain(ArrayList<Integer> values) {
    long sum = 0;
    while (!values.isEmpty()) sum += values.remove(0);
    return sum;
}`,
    prompt: "What is the running time to empty the list?",
    options: ["O(n)", "O(n log n)", "O(1)", "O(n²)"],
    answer: "O(n²)",
    explanation: "The first removal moves n − 1 entries, the second moves n − 2, and so on. The sum of those shifts grows quadratically.",
  },
  {
    title: "Remove from the end of an ArrayList",
    context: "The ArrayList starts with n entries. Removing the last entry clears one slot and leaves the backing capacity unchanged.",
    code: `long drainBack(ArrayList<Integer> values) {
    long sum = 0;
    while (!values.isEmpty()) {
        sum += values.remove(values.size() - 1);
    }
    return sum;
}`,
    prompt: "What is the running time to empty the list?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    answer: "O(n)",
    explanation: "Each removal clears one slot and updates the size. The n removals therefore take linear total work.",
  },
  {
    title: "Push and drain a deque",
    context: "The array holds n values. Adding to one end and removing from the other of the ArrayDeque take amortised constant time.",
    code: `long roundTrip(int[] input) {
    ArrayDeque<Integer> queue = new ArrayDeque<>();
    for (int value : input) queue.addLast(value);
    long total = 0;
    while (!queue.isEmpty()) total += queue.removeFirst();
    return total;
}`,
    prompt: "What is the total running time?",
    options: ["O(n²)", "O(n)", "O(n log n)", "O(log n)"],
    answer: "O(n)",
    explanation: "Each value produces one enqueue and one dequeue. Amortised constant time per operation gives linear time over 2n operations.",
  },
  {
    title: "Insert descending values into a min-heap",
    context: "The input contains n distinct values in strictly descending order. The priority queue uses a binary min-heap.",
    code: `PriorityQueue<Integer> makeQueue(int[] descending) {
    PriorityQueue<Integer> queue = new PriorityQueue<>();
    for (int value : descending) queue.offer(value);
    return queue;
}`,
    prompt: "What is the total running time for the insertions?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(n²)"],
    answer: "O(n log n)",
    explanation: "Every inserted value becomes the new minimum and rises from its leaf to the root. A constant fraction of insertions occur when the heap has height proportional to log n.",
  },
  {
    title: "Build a heap from the bottom up",
    context: "The array has n entries. Sifting an entry down costs at most the height of that entry's subtree.",
    code: `void heapify(int[] values) {
    for (int i = values.length / 2 - 1; i >= 0; i--) {
        siftDown(values, i);
    }
}`,
    prompt: "What is the worst-case running time of heap construction?",
    options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
    answer: "O(n)",
    explanation: "Many nodes are near the leaves and can move down only a short distance. Summing the heights n/4 × 1 + n/8 × 2 + … gives linear total work.",
  },
  {
    title: "Keep the k largest values",
    context: "The input has n distinct values and 2 ≤ k ≤ n. The min-heap stays at size at most k.",
    code: `PriorityQueue<Integer> largest(int[] values, int k) {
    PriorityQueue<Integer> kept = new PriorityQueue<>();
    for (int value : values) {
        if (kept.size() < k) kept.offer(value);
        else if (value > kept.peek()) {
            kept.poll();
            kept.offer(value);
        }
    }
    return kept;
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(n log k)", "O(n)", "O(k log n)", "O(n × k)"],
    answer: "O(n log k)",
    explanation: "The scan processes every input value. A value can trigger heap updates that traverse up to log k levels. An increasing input keeps replacing the minimum.",
  },
  {
    title: "Peek at a priority queue",
    context: "A binary min-heap already contains n entries and at least one value.",
    code: `int smallest(PriorityQueue<Integer> queue) {
    return queue.peek();
}`,
    prompt: "What is the running time for this query?",
    options: ["O(log n)", "O(1)", "O(n)", "O(n log n)"],
    answer: "O(1)",
    explanation: "The smallest value is already stored at the root. Reading it leaves the heap in place.",
  },
  {
    title: "Look up a value in a balanced tree",
    context: "A Java TreeSet holds n integers in a balanced search tree. Each comparison takes constant time.",
    code: `boolean registered(TreeSet<Integer> ids, int id) {
    return ids.contains(id);
}`,
    prompt: "What is the worst-case time for this lookup?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    answer: "O(log n)",
    explanation: "Each comparison follows one branch toward a leaf. A balanced search tree keeps that path logarithmic in the number of stored entries.",
  },
  {
    title: "Perform ordered membership queries",
    context: "A Java TreeSet already holds n distinct IDs, where n ≥ 2. The array contains q lookup requests.",
    code: `int countRegistered(TreeSet<Integer> ids, int[] requests) {
    int count = 0;
    for (int request : requests) {
        if (ids.contains(request)) count++;
    }
    return count;
}`,
    prompt: "What is the worst-case time for all the queries?",
    options: ["O(n + q)", "O(log(n + q))", "O(q × n)", "O(q log n)"],
    answer: "O(q log n)",
    explanation: "The tree stays at size n and each lookup can traverse a logarithmic path. This pays that cost once for each of the q requests.",
  },
  {
    title: "Build a hash set for membership",
    context: "The stock array has n IDs and the requests array has m IDs. Assume good hash distribution and amortised constant-time insertion.",
    code: `int inStock(int[] stock, int[] requests) {
    HashSet<Integer> available = new HashSet<>();
    for (int id : stock) available.add(id);
    int count = 0;
    for (int id : requests) {
        if (available.contains(id)) count++;
    }
    return count;
}`,
    prompt: "What is the expected total running time?",
    options: ["O(n + m)", "O(n × m)", "O(m log n)", "O(n log n + m)"],
    answer: "O(n + m)",
    explanation: "The first scan inserts each stock ID into the set. The second scan makes one expected constant-time lookup per request.",
  },
  {
    title: "Count frequencies for distinct keys",
    context: "The array has n entries and u distinct numbers. Include the returned map in the space count.",
    code: `Map<Integer, Integer> frequencies(int[] values) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int value : values) counts.merge(value, 1, Integer::sum);
    return counts;
}`,
    prompt: "What is the tightest bound on memory allocated for the result?",
    options: ["O(n)", "O(u)", "O(log u)", "O(u²)"],
    answer: "O(u)",
    explanation: "The map stores one key and one count per distinct value. Repeating an existing value updates its count without adding an entry.",
  },
  {
    title: "Search a linked hash bucket",
    context: "This simple hash table stores collisions in a linked list. All n keys landed in one bucket, and the target is absent.",
    code: `boolean bucketContains(Entry bucket, int target) {
    for (Entry entry = bucket; entry != null; entry = entry.next) {
        if (entry.key == target) return true;
    }
    return false;
}`,
    prompt: "How much time does the bucket search take?",
    options: ["O(log n)", "O(1)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "The hash calculation selects the bucket. With every key in that one chain, the search follows each link before finding that the target is absent.",
  },
  {
    title: "Find the first repeated ID",
    context: "The array has n entries. Assume expected constant-time hash operations with amortised insertion.",
    code: `boolean hasRepeatedId(int[] ids) {
    HashSet<Integer> seen = new HashSet<>();
    for (int id : ids) {
        if (!seen.add(id)) return true;
    }
    return false;
}`,
    prompt: "What are the best-case and worst-case expected running times, in that order?",
    options: ["O(n), O(n)", "O(1), O(log n)", "O(n), O(n²)", "O(1), O(n)"],
    answer: "O(1), O(n)",
    explanation: "The first two IDs can already be equal. If all IDs differ, the method must try adding every element to the set.",
  },
  {
    title: "Grow an immutable string one character at a time",
    context: "The array has n characters. Each concatenation creates a new string containing a copy of the previous prefix.",
    code: `String joinLetters(char[] letters) {
    String result = "";
    for (char letter : letters) result = result + letter;
    return result;
}`,
    prompt: "What is the running time across all concatenations?",
    options: ["O(n²)", "O(n)", "O(n log n)", "O(n³)"],
    answer: "O(n²)",
    explanation: "The new strings have lengths 1, 2, 3, up through n. Copying all those prefixes costs 1 + 2 + … + n character operations.",
  },
  {
    title: "Fill a pre-sized string builder",
    context: "The input contains n characters. The builder is created with room for all n.",
    code: `String joinLetters(char[] letters) {
    StringBuilder result = new StringBuilder(letters.length);
    for (char letter : letters) result.append(letter);
    return result.toString();
}`,
    prompt: "What is the total running time, including conversion to a String?",
    options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
    answer: "O(n)",
    explanation: "Filling the buffer takes one append per character. The final conversion makes at most one linear copy, leaving linear total work.",
  },
  {
    title: "Append strings of different lengths",
    context: "There are n strings containing s characters in total. Individual strings may be empty. The builder grows geometrically when needed.",
    code: `String concatenate(String[] parts) {
    StringBuilder result = new StringBuilder();
    for (String part : parts) result.append(part);
    return result.toString();
}`,
    prompt: "Which bound captures all the work?",
    options: ["O(s)", "O(n × s)", "O(n + s)", "O(n log s)"],
    answer: "O(n + s)",
    explanation: "The loop still visits all n strings, even empty ones. Across the appends and buffer copies, the character work is proportional to the total length s.",
  },
  {
    title: "Count letters in a fixed alphabet",
    context: "The input contains n lowercase English letters. Include the returned count array in the space measurement.",
    code: `int[] letterCounts(String text) {
    int[] counts = new int[26];
    for (int i = 0; i < text.length(); i++) {
        counts[text.charAt(i) - 'a']++;
    }
    return counts;
}`,
    prompt: "How does the allocated memory grow with n?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    answer: "O(1)",
    explanation: "The count array always contains 26 slots. Longer text changes the counts without requiring additional slots.",
  },
];
