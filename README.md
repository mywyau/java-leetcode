# Foxglove Archive

Foxglove Archive is a local app for practising programming and software development. Browse Java exercises by topic, edit your solution with syntax highlighting, and run checks in the browser. The library includes Java fundamentals, recursion, SOLID, and interview problems.

## Run locally

Use Node.js 22 or newer, Bash, and JDK 21 or newer. From the repository root, run the app.

```bash
cd leetcode-practice/web
npm ci
npm run dev
```

Open the homepage to choose a topic or browse the whole exercise library. [Foxglove Archive](http://127.0.0.1:3000)

## Work on an exercise

- **Run checks** saves your code and shows compiler errors or test results.
- Type a dot after a Java variable or class to see member suggestions. The editor underlines compiler errors as you work.
- **Fresh attempt** opens the starter and keeps the previous solution available in the attempt menu.
- The **Theme** menu and the collapsible exercise sidebar let you adjust the workspace.

The browser and terminal share saved attempts under `leetcode-practice/attempts/`. Git ignores that directory. The app runs Java using the JDK on your machine.

## Repository layout

| Path | Purpose |
| --- | --- |
| `leetcode-practice/web/` | Next.js homepage, exercise workspace, and local API |
| `leetcode-practice/curriculum.tsv` | Exercise titles, topics, and difficulty levels |
| `leetcode-practice/problems/` | Prompts, hints, starter files, and checks |
| `leetcode-practice/practice` | Runner used by the app and terminal |
| `leetcode-practice/support/` | Shared Java fixtures and the terminal Big O quiz |

See the practice guide for keyboard shortcuts, the terminal commands, and how to add an exercise. [Practice guide](leetcode-practice/README.md)
