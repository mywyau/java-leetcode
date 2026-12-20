# OneSmallRefactor practice guide

Practise the [NeetCode 150](https://neetcode.io/practice/practice/neetcode150) in Java. The track covers 150 problems across 18 interview topics. Every exercise has a local prompt, a blank implementation, a hint and runnable examples. The selection, topic order and difficulty come from the [published curriculum index](https://github.com/neetcode-gh/leetcode/blob/main/.problemSiteData.json).

## Practise in the browser

With Node.js 22 or newer, Bash, and JDK 21 or newer, run the local Next.js app from the repository root.

```bash
npm ci
npm run dev
```

Open [OneSmallRefactor](http://127.0.0.1:3000) and pick a topic or browse every exercise. In the [exercise workspace](http://127.0.0.1:3000/exercises), you can reveal hints and edit `Solution.java`. **Run checks** saves your code and runs the existing checker. **Fresh attempt** saves your edits and opens the original starter in a new numbered attempt. Use the attempt menu to read an earlier solution.

Use the sidebar filter to switch between broad categories. Browse the full list of topics and search for problems by name on the [Topics page](http://127.0.0.1:3000/topics).

Use the **Theme** menu in the header to change the colour scheme. Select **Monochrome** for black, white, and grey. The app remembers the selection in that browser.

Use **Hide instructions** to give the editor the full workspace width. For more room, click the sidebar icon next to the exercise count. Both panels can be restored independently.

The Java editor highlights syntax and matches brackets. Use **Tab** or **Shift+Tab** to adjust indentation, **Cmd+F** or **Ctrl+F** to find text, **Cmd+S** or **Ctrl+S** to save, and **Cmd+Enter** or **Ctrl+Enter** to run checks. Press **Esc**, then **Tab** to move focus out of the editor.

Type a dot or press **Ctrl+Space** after a Java variable or class to see member suggestions. Choose a suggestion with **Enter** or **Tab**. For an array, try `numbers.` to see `length` and `clone()`. Add `import java.util.Arrays;` and try `Arrays.` for methods like `sort` and `copyOf`. The editor underlines compiler errors in unsaved code. Hover over an underline or its gutter marker to read the message.

The browser and terminal use the same `attempts/` directory. The app runs Java on your machine and is intended for local practice.

## Practise in the terminal

From the repository root, use Bash and JDK 21 or newer.

```bash
cd practice/java
./practice list "Arrays & Hashing"
./practice start two-sum
```

The runner prints the problem and the path to your own `Solution.java`. Running the same command tomorrow resumes that attempt.

See [List questions by topic](#list-questions-by-topic) for a command for every topic.

After Two Sum, try `contains-duplicate`, then `valid-anagram`, then `group-anagrams`. For the last two, ask yourself how you could reuse a character count to group a whole collection of words. Run `./practice list` for the full track or `./practice list window` for the sliding-window problems. Each listing shows difficulty and the ID to pass to the runner.

For list, tree and graph problems, the runner puts the judge's node type next to your solution. Design exercises such as `lru-cache` put the requested class in `Solution.java`. Submit the contents of that file on LeetCode. Local checks also work offline for Premium problems.

Run `start` or `retry` in the integrated terminal of your repository window. The runner uses the `code` command to add the numbered attempt as a project folder and open its `Solution.java` in a tab in that same window. Each attempt has its own Java classpath, so the Java extension can resolve the correct `Solution` and any local node types. Once the project finishes importing, type a dot after an object to see its methods. Saving with **Cmd+S** or **Ctrl+S** formats the file and organises imports.

From an external terminal, the runner targets the last active VS Code window. If the `code` command is unavailable, choose **File > Add Folder to Workspace** in your repository window, select the printed attempt folder, and open its `Solution.java`.

## List questions by topic

From `practice/java/`, run `./practice list` for all questions, or choose a topic command below.

```bash
./practice list "Arrays & Hashing"
./practice list "Two Pointers"
./practice list "Sliding Window"
./practice list "Stack"
./practice list "Binary Search"
./practice list "Linked List"
./practice list "Trees"
./practice list "Tries"
./practice list "Heap / Priority Queue"
./practice list "Backtracking"
./practice list "Graphs"
./practice list "Advanced Graphs"
./practice list "1-D Dynamic Programming"
./practice list "2-D Dynamic Programming"
./practice list "Greedy"
./practice list "Intervals"
./practice list "Math & Geometry"
./practice list "Bit Manipulation"
./practice list "Java Syntax"
./practice list "Java Classes"
./practice list "Java Primitives"
./practice list "Java Data Structures"
./practice list "Java Loops"
./practice list "Java Recursion"
./practice list SOLID
```

## Java fundamentals

Each Java drill has a prompt, a hint, and local checks. Use the same `start`, `hint`, `check`, and `retry` commands as the interview track.

```bash
./practice list "Java Syntax"
./practice list "Java Data Structures"
./practice start java-count-character
```

For Valid Anagram, try `java-count-character` first to practise the enhanced for loop. Then try `java-character-counts` to count every letter with a HashMap and `Integer::sum`. The other drills cover conditions, indexing, while loops, string equality, constructors, lists, sets, stacks, queues, linked nodes, and priority queues. Java collection types such as `ArrayList` and `HashMap` live in `java.util`; import the types you use at the top of your attempt.

### Practise primitive types and collections

From `practice/java/`, start with the running total exercise.

```bash
./practice list "Java Primitives"
./practice start java-total-ticket-sales
./practice check java-total-ticket-sales
```

The four primitive drills cover `int` and `long` for totals, `float` and `double` for averages, `char` and `boolean` for a seat chart, and `byte` and `short` for storing a colour channel.

Run `./practice list "Java Data Structures"` to continue with collections. Try `java-list-to-int-array` for `size()`, `get(i)`, and array indexing, then `java-index-order-labels` for key-based lookup with a `HashMap`. Use `java-first-repeat` for sets, `java-undo-stack` for stacks, `java-serve-queue` for queues, and `java-smallest-values` for priority queues.

### Practise Java loops

Start with `./practice start java-count-serves`. The first two drills use the same queue events. In the first, a for-each loop reads each event and counts the serves. In the second, an indexed loop records where each serve occurred. For `["Jo", "serve", "serve", "Li"]` the count is `2` and the positions are `[1, 2]`.

Run `./practice list "Java Loops"` for the full sequence. The later drills cover counting backwards, stepping by two, nesting loops, skipping or stopping early, and choosing between `while` and `do-while`. Each hint includes a short Java example to trace before writing your own loop.

### Practise recursion in Java

Run these commands from `practice/java/`:

```bash
./practice list "Java Recursion"
./practice start java-recursive-factorial
./practice check java-recursive-factorial
```

Work through the listed exercises in order. Factorial handles a single smaller input. Array sum and palindrome add index bounds. Counting matches splits an array into two halves. Grid paths adds the results of two possible first moves.

For each exercise, write down the smallest input you can answer directly, then describe how each recursive call gets closer to that base case. Trace one small example before editing `Solution.java`. Use `./practice hint java-recursive-factorial` if you get stuck.

### Practise Big O by reading code

Run `./practice big-o` from this directory for nine questions. Each shows a Java snippet. Predict how its work grows when the input doubles, then enter A, B, C, or D to see the explanation. Enter Q to leave the quiz.

Start with array access and simple loops, then practise halving, counting pairs, and tracking two input sizes. The last three questions revisit Two Sum, palindrome checking, and binary search. Pay attention to whether each question asks about running time or extra memory.

## Practise SOLID in Java

Each exercise starts with a small design problem in `Solution.java`. Read the prompt, run the checks, and refactor the code. Keep any helper classes and interfaces in `Solution.java` so the runner can compile them. The checkout receipt checks pass before and after the refactor because that exercise asks you to preserve its output. The other exercises have a check that fails until you implement the requested change. Use the prompt's design question to review your work after the checks pass.

```bash
./practice list SOLID
./practice start solid-single-responsibility
./practice check solid-single-responsibility
./practice hint solid-single-responsibility
```

| Principle | Exercise ID | Practice |
| --- | --- | --- |
| Single Responsibility | `solid-single-responsibility` | Separate checkout pricing from receipt formatting. |
| Open/Closed | `solid-open-closed` | Add a discount the price calculator can apply without a new branch. |
| Liskov Substitution | `solid-liskov-substitution` | Keep gift cards usable at checkout and give the refund desk a payment it can rely on. |
| Liskov Substitution | `solid-liskov-bookmarks` | Make a bookmark work with ordinary and chapter-aware reading progress. |
| Interface Segregation | `solid-interface-segregation` | Give printing and scanning clients only the operations they use. |
| Dependency Inversion | `solid-dependency-inversion` | Run checkout with either a card gateway or a fake gateway. |

## One practice session

1. Work the example on paper. Describe the simplest solution you could write and estimate how many operations it takes.
2. Edit the printed file, then run `./practice check two-sum`. If you get stuck, run `./practice hint two-sum`. Try to explain why the hint works before changing the code.
3. After the checks pass, predict the output for an edge case of your own. Add it to `problems/two-sum/Checks.java` and run the checks again. You can also paste your `Solution` class into LeetCode for the full judge.
4. At the bottom of your attempt, leave a Java comment answering three questions. What information did you keep as you scanned the input? Why was it enough? How much time and extra space did you use?
5. A day or two later, run `./practice retry two-sum` and solve it from a blank method. Compare the two numbered files afterward. If you needed the hint again, revisit the problem next week.

Use `./practice list` to see the available problems. Replace `two-sum` in any command with another problem ID. `check` runs the newest attempt by default. Pass an attempt number after the problem ID to check a specific attempt. Your attempts stay under `attempts/<problem>/<number>/` and are ignored by Git.

## Add an exercise

To add your own problem, copy a folder in `problems/` to a new lowercase, hyphenated ID. Update its prompt, hint, blank solution signature, and checks. The runner lists it under **Additional problems**. To put it in a topic, add a matching row to [curriculum.tsv](curriculum.tsv).
