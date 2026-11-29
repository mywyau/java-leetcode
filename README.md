# Java LeetCode

## LeetCode practice runner

Open [java-leetcode.code-workspace](java-leetcode.code-workspace) in VS Code. From the repository root, start or resume a Java attempt with Bash and JDK 21 or newer.

```bash
cd leetcode-practice
./practice list
./practice start two-sum
```

The [practice guide](leetcode-practice/README.md) covers hints, local checks, and fresh attempts across all 150 questions.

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

