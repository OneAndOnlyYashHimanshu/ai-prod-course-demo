# Git and GitHub for Weather Lab

Git records versions of files on your computer. GitHub hosts copies of those versions online. You will **fork** the instructor’s repository on GitHub, **clone** your fork to your computer, and do your work on two **branches**. A **commit** saves a set of changes locally. A **push** uploads your commits to your fork.

Type the commands in order. Replace uppercase placeholders with your own values before running a command. Use Terminal on macOS or Linux, or Git Bash on Windows. When using AI, ask it to explain the command first, then run it yourself and read the output. Share only the output needed for the question and omit credentials.

## 1. Fork, clone, and start your debugging branch

1. Run `git --version` and `node --version` to check your tools. Install Git if the first command is missing and use Node.js 22 or later.
2. Sign in to GitHub.com and open the [course repository](https://github.com/anupamsobti/ai-prod-course-demo). Click **Fork**, choose your account as the owner, and click **Create fork**.
3. On your fork, click **Code**, select **HTTPS**, and copy the URL. In a terminal, go to the folder where you want the project and run the following.

```sh
git clone https://github.com/YOUR-USERNAME/ai-prod-course-demo.git
cd ai-prod-course-demo
git remote -v
git switch -c assignment/api-debugging
git branch --show-current
git status --short
```

`origin` is the name Git gives the repository you cloned from. Both the fetch and push URLs should show your account name. Your current branch should be `assignment/api-debugging`. No output from `git status --short` means your working files match the last commit.

If Git asks for your identity when committing, set it inside this clone. Use the commit email you chose in GitHub settings, including your GitHub no-reply email if you use one.

```sh
git config user.name "YOUR NAME"
git config user.email "YOUR COMMIT EMAIL"
```

If a push asks you to sign in, follow [GitHub’s command-line authentication instructions](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github#authenticating-with-the-command-line).

> AI prompt: “I’m new to Git. Show me how to confirm that my browser is on my fork and my local origin points to the same repository. Explain the expected outputs of git remote -v, git branch --show-current, and git status --short. Wait for my observations before suggesting any changes.”

## 2. Review and commit each exercise

Run the regression test before the fix, then again after the fix. Once the relevant tests pass, run the following. Replace the example filenames with the exact paths shown by `git status --short`. For Exercise 1, `server.js` and a new test file under `test/` are typical.

```sh
git branch --show-current
git status --short
git diff
git add -- server.js test/coordinates.test.js
git diff --staged
git commit -m "Validate weather coordinates"
git log -1 --oneline
git status --short
```

`git add` stages the files you intend to commit. `git diff --staged` shows what the commit will include, including new files after staging. If you staged an unrelated file, run `git restore --staged -- PATH-TO-FILE` to take it out of the next commit while keeping your local edits. Repeat the cycle for each exercise with an appropriate message. Save the commit IDs in your workbook.

> AI prompt: “Help me review my status and staged diff for Exercise [number]. Which files belong in this commit, and which changes need more review? Suggest a commit message that describes the behavior change. Leave the staging and commit commands for me to run.”

## 3. Push and verify the debugging branch

```sh
git push -u origin assignment/api-debugging
git log -3 --oneline
```

The first push with `-u` tells Git which branch on your fork should track the local branch. Open your fork on GitHub.com, select **assignment/api-debugging** in the branch selector, and open its commit history. Compare the latest three exercise commit IDs with the ones in your terminal and open a commit to see the fix and test diff. Copy the branch URL.

> AI prompt: “On GitHub.com, walk me through selecting my debugging branch, finding its commit history, and opening a commit diff. I’ll tell you which owner, branch, commit IDs, and files I see. Help me compare them with git log -3 --oneline and explain what the web evidence verifies.”

If the branch is missing, check the fork owner, refresh the page, and read the push output. If the push was rejected, save the exact error and ask AI to explain it before retrying. Use a normal push once the cause is resolved.

## 4. Branch from the completed debugging work

Check that you have saved the debugging work and are on `assignment/api-debugging`. Replace `YOUR-FEATURE` with a short name such as `wind-gusts`.

```sh
git branch --show-current
git status --short
git switch -c feature/YOUR-FEATURE
git log -1 --oneline
```

The first commit you see on the new branch should match the latest debugging commit. Fill in the feature plan in your fork’s README and include it with your frontend commit. Use the same review and commit cycle for the frontend, backend, and integration stages. Check your active branch before each commit.

> AI prompt: “Help me verify my new feature branch starts at the latest debugging commit. Explain how to compare the branch names and commit IDs. I’ll review and commit each layer separately.”

## 5. Push the feature and verify it on GitHub.com

```sh
git push -u origin feature/YOUR-FEATURE
git log -3 --oneline
```

1. In **your fork** on GitHub.com, select the feature branch. Open its commit history and confirm the three feature commits are present, with frontend first, then backend, then integration.
2. Open two commits individually. Check the file changes and identify the test evidence that belongs with each stage. To see the complete feature diff, open `https://github.com/YOUR-USERNAME/ai-prod-course-demo/compare/assignment/api-debugging...feature/YOUR-FEATURE` with your values filled in. This compares the feature to your completed debugging branch.
3. Record both branch URLs, the feature commit IDs, and one observation from the diff. GitHub.com shows the code and commit history. Use the local demo server, Swagger UI, and test commands to verify the running app.

> AI prompt: “Guide me through checking the feature branch and GitHub comparison against my debugging branch. I’ll share the commit IDs and visible changes. Help me trace one UI action through the request, response, and display from the diff, then tell me which parts I still need to verify with a local browser or test. Ask me to provide the actual result before marking a check as passed.”
