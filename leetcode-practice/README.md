# LeetCode practice in Java

Practise the [NeetCode 150](https://neetcode.io/practice/practice/neetcode150) in Java. The track covers 150 problems across 18 interview topics. Every exercise has a local prompt, a blank implementation, a hint and runnable examples. The selection, topic order and difficulty come from the [published curriculum index](https://github.com/neetcode-gh/leetcode/blob/main/.problemSiteData.json).

From the repository root, use Bash and JDK 21 or newer.

```bash
cd leetcode-practice
./practice list "Arrays & Hashing"
./practice start two-sum
```

The runner prints the problem and the path to your own `Solution.java`. Running the same command tomorrow resumes that attempt.

After Two Sum, try `contains-duplicate`, then `valid-anagram`, then `group-anagrams`. For the last two, ask yourself how you could reuse a character count to group a whole collection of words. Run `./practice list` for the full track or `./practice list window` for the sliding-window problems. Each listing shows difficulty and the ID to pass to the runner.

For list, tree and graph problems, the runner puts the judge's node type next to your solution. Design exercises such as `lru-cache` put the requested class in `Solution.java`. Submit the contents of that file on LeetCode. Local checks also work offline for Premium problems.

In VS Code, open the `java-leetcode` folder or [java-leetcode.code-workspace](../java-leetcode.code-workspace). From `leetcode-practice/` in that window's integrated terminal, run `./practice start <problem>` to create or resume an attempt. The runner configures Java format-on-save for attempts that do not already have their own VS Code settings. The runner uses `code --add` to add the numbered attempt as a folder in the active window. The Java extension can then import it for formatting, navigation, and documentation. Each added folder appears in Explorer and is recorded in the current workspace. If you started in another terminal, rerun `start` in the repo window's terminal to register the same attempt.

## Java fundamentals

The runner also includes 13 Java drills. Each prompt gives a concrete example, each hint explains the relevant syntax, and the local checks exercise the result. Use the same `start`, `hint`, `check`, and `retry` commands as the interview track.

```bash
./practice list "Java Syntax"
./practice list "Java Data Structures"
./practice start java-count-character
```

For Valid Anagram, try `java-count-character` first to practise the enhanced for loop. Then try `java-character-counts` to count every letter with a HashMap and `Integer::sum`. The other drills cover conditions, indexing, while loops, string equality, constructors, lists, sets, stacks, queues, linked nodes, and priority queues. Java collection types such as `ArrayList` and `HashMap` live in `java.util`; import the types you use at the top of your attempt.

## One practice session

1. Work the example on paper. Describe the simplest solution you could write and estimate how many operations it takes.
2. Edit the printed file, then run `./practice check two-sum`. If you get stuck, run `./practice hint two-sum`. Try to explain why the hint works before changing the code.
3. After the checks pass, predict the output for an edge case of your own. Add it to `problems/two-sum/Checks.java` and run the checks again. You can also paste your `Solution` class into LeetCode for the full judge.
4. At the bottom of your attempt, leave a Java comment answering three questions. What information did you keep as you scanned the input? Why was it enough? How much time and extra space did you use?
5. A day or two later, run `./practice retry two-sum` and solve it from a blank method. Compare the two numbered files afterward. If you needed the hint again, revisit the problem next week.

Use `./practice list` to see the available problems. Replace `two-sum` in any command with another problem ID. `check` always runs the newest attempt for that problem. Your attempts stay under `attempts/<problem>/<number>/` and are ignored by Git.

## Java walkthroughs for the original starters

| Problem ID | Try on LeetCode | Compare after solving |
| --- | --- | --- |
| `two-sum` | [Two Sum](https://leetcode.com/problems/two-sum/) | [Java reference](../app/src/main/java/dsa/hash_maps/TwoSum.java) |
| `binary-search` | [Binary Search](https://leetcode.com/problems/binary-search/) | [Java reference](../app/src/main/java/dsa/searching/BinarySearchExample.java) |
| `valid-parentheses` | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | [Java reference](../app/src/main/java/dsa/stacks_and_queues/ValidParentheses.java) |

To add your own problem, copy a folder in `problems/` to a new lowercase, hyphenated ID. Update its prompt, hint, blank solution signature, and checks. The runner lists it under **Additional problems**. To put it in a topic, add a matching row to [curriculum.tsv](curriculum.tsv).
