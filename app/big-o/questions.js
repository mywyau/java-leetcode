import { collectionQuestions } from "./question-bank/collections-and-strings.js";
import { graphQuestions } from "./question-bank/graphs-and-trees.js";
import { loopQuestions } from "./question-bank/loops.js";
import { recursionQuestions } from "./question-bank/recursion-and-search.js";
import { algorithmQuestions } from "./question-bank/sorting-and-dynamic-programming.js";

export const questions = [
  {
    title: "Read one score",
    context: "The nonempty array contains n scores.",
    code: `int firstScore(int[] scores) {
    return scores[0];
}`,
    prompt: "How does the running time grow?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(1)",
    explanation: "The method reads one array element for any input size. Doubling the array still takes one read.",
  },
  {
    title: "Total the scores",
    context: "The array contains n scores.",
    code: `int total(int[] scores) {
    int sum = 0;
    for (int score : scores) {
        sum += score;
    }
    return sum;
}`,
    prompt: "What is the running time?",
    options: ["O(n²)", "O(1)", "O(n)", "O(log n)"],
    answer: "O(n)",
    explanation: "Each score adds one loop iteration. Doubling the number of scores doubles the number of additions.",
  },
  {
    title: "Scan the same array twice",
    context: "Both loops read the same n scores. The array contains at least one score.",
    code: `int range(int[] scores) {
    int low = scores[0];
    int high = scores[0];
    for (int score : scores) {
        low = Math.min(low, score);
    }
    for (int score : scores) {
        high = Math.max(high, score);
    }
    return high - low;
}`,
    prompt: "What is the running time of the whole method?",
    options: ["O(1)", "O(n²)", "O(log n)", "O(n)"],
    answer: "O(n)",
    explanation: "Two separate passes give n + n visits. The constant factor 2 drops out, leaving O(n).",
  },
  {
    title: "Keep halving",
    context: "The positive starting value of remaining is n.",
    code: `int rounds(int remaining) {
    int count = 0;
    while (remaining > 1) {
        remaining /= 2;
        count++;
    }
    return count;
}`,
    prompt: "What is the running time as n grows?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: "O(log n)",
    explanation: "Starting at 8 takes three divisions (8 → 4 → 2 → 1). Starting at 16 adds one division. That is logarithmic growth.",
  },
  {
    title: "Compare every pair",
    context: "The array contains n IDs. The inner loop gets shorter on each pass.",
    code: `long countMatchingPairs(int[] ids) {
    long matches = 0;
    for (int i = 0; i < ids.length; i++) {
        for (int j = i + 1; j < ids.length; j++) {
            if (ids[i] == ids[j]) {
                matches++;
            }
        }
    }
    return matches;
}`,
    prompt: "What is the running time?",
    options: ["O(n²)", "O(n)", "O(n log n)", "O(1)"],
    answer: "O(n²)",
    explanation: "Four IDs give 3 + 2 + 1 comparisons. In general the count is n(n − 1)/2, which grows quadratically.",
  },
  {
    title: "Track two input sizes",
    context: "The morning shift has n scores and the evening shift has m. Either can grow independently.",
    code: `int shiftTotal(int[] morning, int[] evening) {
    int sum = 0;
    for (int score : morning) sum += score;
    for (int score : evening) sum += score;
    return sum;
}`,
    prompt: "Which running-time bound accounts for both inputs?",
    options: ["O(n × m)", "O(n)", "O(n + m)", "O(m)"],
    answer: "O(n + m)",
    explanation: "The loops do n additions and m additions. With 3 morning scores and 100 evening scores, the total is 103 additions.",
  },
  {
    title: "Analyse two pointers",
    context: "The sorted array contains n numbers. Exactly one pair adds up to the target.",
    code: `int left = 0;
int right = numbers.length - 1;
while (left < right) {
    long sum = (long) numbers[left] + numbers[right];
    if (sum == target) return new int[] {left, right};
    if (sum < target) left++;
    else right--;
}`,
    prompt: "What are the best-case and worst-case running times, in that order?",
    options: ["O(n), O(n)", "O(1), O(log n)", "O(n), O(n²)", "O(1), O(n)"],
    answer: "O(1), O(n)",
    explanation: "The endpoints can match on the first check. Each miss moves one pointer by one step, so a match may take up to n − 1 checks.",
  },
  {
    title: "Spot the extra space",
    context: "The input string contains n characters. The method checks for an exact palindrome.",
    code: `boolean mirrored(String text) {
    char[] letters = text.toCharArray();
    int left = 0;
    int right = letters.length - 1;
    while (left < right) {
        if (letters[left] != letters[right]) return false;
        left++;
        right--;
    }
    return true;
}`,
    prompt: "How much extra memory does the method use, excluding the input string?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(n)",
    explanation: "The two indices use constant space, and toCharArray() allocates a new array of length n. Reading the string with charAt() would use O(1) extra space.",
  },
  {
    title: "Combine a loop and a search",
    context: "Both arrays have length n. The IDs are sorted. Each binary search halves its remaining search range.",
    code: `int countFound(int[] sortedIds, int[] requests) {
    int found = 0;
    for (int id : requests) {
        if (Arrays.binarySearch(sortedIds, id) >= 0) {
            found++;
        }
    }
    return found;
}`,
    prompt: "What is the worst-case running time of the whole method?",
    options: ["O(n + log n)", "O(n²)", "O(n log n)", "O(log n)"],
    answer: "O(n log n)",
    explanation: "The loop makes n searches. Each search can take up to O(log n) time, so multiply the number of searches by the cost of one search.",
  },
  {
    title: "Read a fixed number of columns",
    context: "There are n rows. Each row always has four entries.",
    code: `int totalRows(int[][] rows) {
    int sum = 0;
    for (int[] row : rows) {
        for (int column = 0; column < 4; column++) {
            sum += row[column];
        }
    }
    return sum;
}`,
    prompt: "What is the running time as n grows?",
    options: ["O(log n)", "O(n²)", "O(1)", "O(n)"],
    answer: "O(n)",
    explanation: "Each row always contributes four additions. The total is 4n additions, which grows linearly even though the loops are nested.",
  },
  {
    title: "Find the dominant phase",
    context: "The input contains n scores. Both loops inside the second phase visit all n scores.",
    code: `long countHigherScores(int[] scores) {
    long total = 0;
    for (int score : scores) {
        if (score > 0) total++;
    }
    for (int first : scores) {
        for (int second : scores) {
            if (second > first) total++;
        }
    }
    return total;
}`,
    prompt: "What is the running time of both phases together?",
    options: ["O(n)", "O(n²)", "O(n log n)", "O(n³)"],
    answer: "O(n²)",
    explanation: "The first phase performs n comparisons. The second performs n × n comparisons. The quadratic term grows fastest in n + n².",
  },
  {
    title: "Pair two lists",
    context: "There are n available mentors and m students. Both lists are nonempty and can grow independently.",
    code: `long countMatches(int[] mentors, int[] students) {
    long matches = 0;
    for (int mentor : mentors) {
        for (int student : students) {
            if (mentor == student) matches++;
        }
    }
    return matches;
}`,
    prompt: "Which running-time bound accounts for both list sizes?",
    options: ["O(n + m)", "O(n log m)", "O(n × m)", "O(m)"],
    answer: "O(n × m)",
    explanation: "For each of the n mentors the method compares all m students. With 3 mentors and 20 students, it makes 60 comparisons.",
  },
  {
    title: "Search a sorted array",
    context: "The array contains n integers in ascending order.",
    code: `int find(int[] values, int target) {
    int low = 0;
    int high = values.length - 1;
    while (low <= high) {
        int middle = low + (high - low) / 2;
        if (values[middle] == target) return middle;
        if (values[middle] < target) low = middle + 1;
        else high = middle - 1;
    }
    return -1;
}`,
    prompt: "What is the worst-case running time?",
    options: ["O(log n)", "O(n²)", "O(1)", "O(n)"],
    answer: "O(log n)",
    explanation: "Each miss discards at least half the remaining candidates. Doubling the input adds at most one more check to the worst case.",
  },
  {
    title: "Sort, then scan",
    context: "The array contains n integers. Assume mergeSort’s worst-case running time grows as n log n.",
    code: `int countAdjacentDuplicates(int[] values) {
    mergeSort(values);
    int count = 0;
    for (int i = 1; i < values.length; i++) {
        if (values[i] == values[i - 1]) count++;
    }
    return count;
}`,
    prompt: "What is the worst-case running time of the whole method?",
    options: ["O(log n)", "O(n²)", "O(n log n)", "O(n)"],
    answer: "O(n log n)",
    explanation: "The sort and the scan are separate phases, so add their costs. Sorting grows faster than the single O(n) scan.",
  },
  {
    title: "Track a running total",
    context: "The input array contains n integers. Count only memory used in addition to the input.",
    code: `long sumPositive(int[] values) {
    long sum = 0;
    for (int value : values) {
        if (value > 0) sum += value;
    }
    return sum;
}`,
    prompt: "How much extra memory does the method use?",
    options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
    answer: "O(1)",
    explanation: "The current value and running total are reused each iteration. A longer array takes more time and the same amount of extra memory.",
  },
  {
    title: "Allocate a square grid",
    context: "The grid has n rows and n columns. Count the storage for the whole returned grid.",
    code: `int[][] newGrid(int n) {
    return new int[n][n];
}`,
    prompt: "How does the amount of allocated memory grow?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
    answer: "O(n²)",
    explanation: "The grid contains n² integer slots plus space for n row references. Doubling both dimensions quadruples the number of slots.",
  },
  {
    title: "Count the calls on the stack",
    context: "The method starts with a nonnegative integer n.",
    code: `long sumDown(int n) {
    if (n == 0) return 0;
    return n + sumDown(n - 1);
}`,
    prompt: "How much extra memory does the call stack use at its deepest point?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(n)",
    explanation: "Each call waits for its child before adding n. The calls for n, n − 1, and all the way down to 0 are on the stack together.",
  },
  {
    title: "Halve a recursive input",
    context: "The starting value of remaining is a positive integer n.",
    code: `int countHalves(int remaining) {
    if (remaining <= 1) return 0;
    return 1 + countHalves(remaining / 2);
}`,
    prompt: "How much extra memory does the call stack use at its deepest point?",
    options: ["O(n²)", "O(1)", "O(n)", "O(log n)"],
    answer: "O(log n)",
    explanation: "Each call halves the argument and adds one stack frame. Doubling the starting value adds one frame to the deepest chain.",
  },
  {
    title: "Follow both branches",
    context: "The recursion starts at depth n. Assume each call is evaluated separately, with no caching.",
    code: `long countLeaves(int depth) {
    if (depth == 0) return 1;
    long left = countLeaves(depth - 1);
    long right = countLeaves(depth - 1);
    return left + right;
}`,
    prompt: "What is the running time as the depth grows?",
    options: ["O(n²)", "O(n log n)", "O(2ⁿ)", "O(n)"],
    answer: "O(2ⁿ)",
    explanation: "Each level has twice as many calls as the previous one. The bottom level alone contains 2ⁿ calls, and all levels together contain 2ⁿ⁺¹ − 1.",
  },
  {
    title: "Grow a dynamic array",
    context: "Start with an empty array of capacity 1. Whenever it fills up, append doubles the capacity and copies the existing elements.",
    code: `for (int i = 0; i < n; i++) {
    buffer.append(i);
}`,
    prompt: "What is the amortised time per append over the full sequence?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    answer: "O(1)",
    explanation: "The resizes copy 1, then 2, then 4 elements and so on. That geometric sum is O(n) across all n appends, so the amortised cost is constant per append.",
  },
  ...loopQuestions,
  ...collectionQuestions,
  ...recursionQuestions,
  ...graphQuestions,
  ...algorithmQuestions,
];

export function pickQuestions() {
  const shuffled = [...questions];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled.slice(0, 10);
}
