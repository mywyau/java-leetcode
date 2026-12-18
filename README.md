# Java LeetCode

## Start the exercises

Open [java-leetcode.code-workspace](java-leetcode.code-workspace) in VS Code. In the integrated terminal, enter the practice directory once from the repository root.

```bash
cd leetcode-practice
```

### Big O quiz

```bash
./practice big-o
```

Read each Java snippet and type A, B, C, or D to see the explanation. The nine questions start with one array lookup and build up to time and space trade-offs. Type Q to quit.

### Java coding exercises

For a searchable exercise list and a browser editor, see the [local practice app](leetcode-practice/README.md#practise-in-the-browser).

With Bash and JDK 21 or newer, list the exercises and start one by its ID. For example, to practise the sorted Two Sum problem, run

```bash
./practice list "Two Pointers"
./practice start two-sum-ii-input-array-is-sorted
```

Edit and save the generated `Solution.java`, then run `./practice check two-sum-ii-input-array-is-sorted`. Use `./practice hint two-sum-ii-input-array-is-sorted` for a hint. Running the same `start` command resumes your attempt. See the [practice guide](leetcode-practice/README.md) for more.

### List questions by topic

From `leetcode-practice/`, run `./practice list` to see the interview questions and Java drills. Each row includes the problem ID you can pass to `./practice start`.

| Topic | Command |
| --- | --- |
| Arrays & Hashing | `./practice list "Arrays & Hashing"` |
| Two Pointers | `./practice list "Two Pointers"` |
| Sliding Window | `./practice list "Sliding Window"` |
| Stack | `./practice list "Stack"` |
| Binary Search | `./practice list "Binary Search"` |
| Linked List | `./practice list "Linked List"` |
| Trees | `./practice list "Trees"` |
| Tries | `./practice list "Tries"` |
| Heap / Priority Queue | `./practice list "Heap / Priority Queue"` |
| Backtracking | `./practice list "Backtracking"` |
| Graphs | `./practice list "Graphs"` |
| Advanced Graphs | `./practice list "Advanced Graphs"` |
| 1-D Dynamic Programming | `./practice list "1-D Dynamic Programming"` |
| 2-D Dynamic Programming | `./practice list "2-D Dynamic Programming"` |
| Greedy | `./practice list "Greedy"` |
| Intervals | `./practice list "Intervals"` |
| Math & Geometry | `./practice list "Math & Geometry"` |
| Bit Manipulation | `./practice list "Bit Manipulation"` |
| Java Syntax | `./practice list "Java Syntax"` |
| Java Classes | `./practice list "Java Classes"` |
| Java Primitives | `./practice list "Java Primitives"` |
| Java Data Structures | `./practice list "Java Data Structures"` |
| Java Loops | `./practice list "Java Loops"` |
| Java Recursion | `./practice list "Java Recursion"` |
| SOLID | `./practice list SOLID` |

Filters match any part of a topic name and ignore case. For example, `./practice list java` lists all Java topics, and `./practice list "Graphs"` includes Advanced Graphs.

### First time running

To generate the necessary files to run a java project

Try :

```
gradle wrapper
```



## to run specific apps/classes, use custom runner script:

Please look inside build.gradle.kts for task names to run

```
./run.sh <task name>
```

```
./run.sh forLoopExamples
```

