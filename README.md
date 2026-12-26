# OneSmallRefactor

OneSmallRefactor is a local app for practising programming and software development. The shared exercises support Java, Python, Scala, TypeScript, and Go. The library covers programming fundamentals, error handling, recursion, SOLID, and data structures and algorithms. Dedicated topics cover functional programming in Scala and concurrency in Go. System Design offers practice prompts for architecture decisions.

## Run locally

Use Node.js 22 or newer. For Java checks, install Bash and JDK 21 or newer. For Python checks, make Python 3.10 or newer available as `python3`. TypeScript uses the compiler installed by `npm ci`. For Go checks, put Go 1.22 or newer on your `PATH`.

Scala checks use JDK 21 or newer and Scala CLI. Put `scala-cli` on the dev server's `PATH` or add `SCALA_CLI=/absolute/path/to/scala-cli` to `.env.local` at the repository root. Restart the dev server after changing its environment. The terminal runner reads `SCALA_CLI` from the shell environment. The first Scala run may download compiler dependencies. [Scala CLI installation](https://scala-cli.virtuslab.org/install/)

From the repository root, run the app.

```bash
npm ci
npm run dev
```

Open the homepage to choose a topic or browse the whole exercise library. [OneSmallRefactor](http://127.0.0.1:3000)

## Hosted practice on Vercel

Set `ENABLE_HOSTED_PRACTICE=true` in the Vercel project's Environment Variables for Preview or Production, then deploy that environment. Set it to `false` or leave it unset to disable hosted practice. [Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables)

With the switch enabled, the hosted editor saves one draft per exercise and language in the current browser. **Run checks** is available for Python and runs the repository's test cases in a fresh Vercel Sandbox. The deployment uses Vercel OIDC to start each sandbox. [Vercel Sandbox authentication](https://vercel.com/docs/sandbox#authentication)

For a public deployment, apply a per-IP Vercel Firewall rate limit to `POST /api/exercises/*/run`. A starting limit is 10 requests per minute. [Vercel rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

## Accounts with Supabase

The Account page uses a browser-only preview until you supply both Supabase project settings. Supabase Auth stores real accounts. [Supabase password authentication](https://supabase.com/docs/guides/auth/passwords)

1. Create or open a Supabase project. Keep the **Email** provider, sign-ups, and **Confirm email** enabled in **Authentication**.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to your Vercel environment variables, or to `.env.local` for local development. Copy the project URL and publishable key from Supabase. Redeploy on Vercel or restart the local server after changing them. [Supabase API keys](https://supabase.com/docs/guides/api/api-keys)
3. In **Authentication → URL Configuration**, set **Site URL** to the primary app origin, such as `https://your-app.vercel.app`. For a local-only project, use `http://127.0.0.1:3000`. The confirmation email sends users to this origin. [Supabase redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
4. In **Authentication → Email Templates**, update **Confirm signup** so the email links to the app's confirmation route.

   ```html
   <a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&amp;type=email">Confirm your email</a>
   ```

5. To enable self-service account deletion, add the Supabase secret key as `SUPABASE_SECRET_KEY` in the same environment. Keep it server-only. Deletion requires the signed-in user to confirm their current password. [Supabase secret keys](https://supabase.com/docs/guides/api/api-keys#secret-and-service_role-keys)
6. Configure custom SMTP in Supabase before accepting public sign-ups. Supabase's default mail service only sends to project team addresses. [Supabase SMTP setup](https://supabase.com/docs/guides/auth/auth-smtp)

## Web Analytics

In the Vercel project, open **Analytics**, select **Enable**, and redeploy to collect page views and visitor traffic. To monitor requests to the hosted check runner, open **Observability → Functions** and find `/api/exercises/[id]/run`. [Web Analytics setup](https://vercel.com/docs/analytics/quickstart) · [Function observability](https://vercel.com/docs/observability/insights#vercel-functions)

## Work on an exercise

- Open **Practice** and pick a card. Each topic opens its exercise list, and the Scala practice card opens all Scala questions. Use **Change topic** in the sidebar to choose another. [Practice](http://127.0.0.1:3000/topics)
- Use the **Language** picker above the editor to switch languages on a shared problem. A language-specific exercise shows its language above the editor. Each language keeps its own saved code and attempt history.
- **Run checks** saves your code and shows errors or test results.
- **Show test cases** opens the checks with line numbers. Use the file and line in a failure message to find the corresponding assertion.
- **Show solution** reveals a checked reference beside your attempt. It uses the selected language when a reference is available and otherwise shows the Python reference.
- Type a dot after a Java variable or class to see member suggestions. The editor underlines compiler errors as you work.
- **Fresh attempt** opens the starter and keeps the previous solution available in the attempt menu.
- Use the trash menu to delete previous attempts or clear the entire history for the selected exercise and language. Deleting the entire history reopens the starter code.
- The **Theme** menu and the collapsible exercise sidebar let you adjust the workspace.

The browser and terminal share saved attempts under each language's `attempts/` directory. Git ignores those directories.

To practise Python in the terminal, create an attempt and edit the `solution.py` file first. Then run its checks.

```bash
python3 practice/python/practice start python-total-tickets
python3 practice/python/practice check python-total-tickets
```

For Scala, TypeScript, and Go, use the Node-based runners. `start` opens or creates an attempt, and `check` runs its checks.

```bash
node practice/scala/practice.mjs start scala-validate-withdrawal
node practice/scala/practice.mjs check scala-validate-withdrawal
node practice/typescript/practice.mjs start typescript-validate-withdrawal
node practice/typescript/practice.mjs check typescript-validate-withdrawal
node practice/go/practice.mjs start go-validate-withdrawal
node practice/go/practice.mjs check go-validate-withdrawal
```

## Repository layout

| Path | Purpose |
| --- | --- |
| `app/` | Next.js homepage, exercise workspace, and local API |
| `lib/` | App logic, runner integration, and Java editor assistance |
| `practice/java/curriculum.tsv` | Exercise titles, topics, and difficulty levels |
| `practice/java/problems/` | Prompts, hints, starter files, and checks |
| `practice/java/practice` | Runner used by the app and terminal |
| `practice/java/support/` | Shared Java fixtures and the terminal Big O quiz |
| `practice/python/variants.tsv` | Python exercise IDs and the shared problem IDs they implement |
| `practice/python/` | Python starters, checks, optional prompt overrides, and runner |
| `practice/scala/` | Scala starters, native checks, and shared JVM checks |
| `practice/typescript/` | TypeScript starters, Node checks, optional prompt overrides, and runner |
| `practice/go/` | Go starters, standard-library tests, optional prompt overrides, and runner |

To add another language, register its runner and editor language, then map its variant IDs to the shared problem IDs. Put each variant's starter and checks in its own language directory. A variant can supply its own prompt and hint where the language changes how the problem is explained.

Language-specific exercises use a four-column row in that language's `variants.tsv` with the topic, difficulty, exercise ID, and title. Keep the prompt, hint, starter, and checks in the exercise directory. Two-column rows link a language variant to a shared problem ID.

See the Java practice guide for keyboard shortcuts, Java terminal commands, and how to add a Java exercise. [Java practice guide](practice/java/README.md)
