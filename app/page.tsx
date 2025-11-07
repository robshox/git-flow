export default function Home() {
  const sections = [
    {
      title: "Basic Commands",
      commands: [
        { cmd: "git init", desc: "Initialize a new Git repository" },
        { cmd: "git clone <url>", desc: "Clone a remote repository" },
        { cmd: "git status", desc: "Check the status of your working directory" },
        { cmd: "git log", desc: "View commit history" },
        { cmd: "git log --oneline", desc: "View compact commit history" },
        { cmd: "git diff", desc: "Show changes in working directory" },
        { cmd: "git diff --staged", desc: "Show changes staged for commit" },
      ],
    },
    {
      title: "Staging & Committing",
      commands: [
        { cmd: "git add <file>", desc: "Stage a specific file" },
        { cmd: "git add .", desc: "Stage all changes" },
        { cmd: "git add -A", desc: "Stage all changes including deletions" },
        { cmd: "git commit -m \"message\"", desc: "Commit staged changes with a message" },
        { cmd: "git commit -am \"message\"", desc: "Stage and commit all tracked files" },
        { cmd: "git commit --amend", desc: "Modify the last commit" },
        { cmd: "git reset HEAD <file>", desc: "Unstage a file" },
      ],
    },
    {
      title: "Branching",
      commands: [
        { cmd: "git branch", desc: "List all local branches" },
        { cmd: "git branch <name>", desc: "Create a new branch" },
        { cmd: "git checkout <branch>", desc: "Switch to a branch" },
        { cmd: "git checkout -b <name>", desc: "Create and switch to a new branch" },
        { cmd: "git switch <branch>", desc: "Switch to a branch (newer syntax)" },
        { cmd: "git switch -c <name>", desc: "Create and switch to a branch (newer)" },
        { cmd: "git branch -d <branch>", desc: "Delete a local branch" },
        { cmd: "git branch -D <branch>", desc: "Force delete a local branch" },
        { cmd: "git merge <branch>", desc: "Merge a branch into current branch" },
      ],
    },
    {
      title: "Remote Operations",
      commands: [
        { cmd: "git remote -v", desc: "List all remotes" },
        { cmd: "git remote add <name> <url>", desc: "Add a remote repository" },
        { cmd: "git fetch", desc: "Download changes from remote" },
        { cmd: "git pull", desc: "Fetch and merge from remote" },
        { cmd: "git pull --rebase", desc: "Pull with rebase instead of merge" },
        { cmd: "git push", desc: "Push commits to remote" },
        { cmd: "git push -u origin <branch>", desc: "Push and set upstream branch" },
        { cmd: "git push --force", desc: "Force push (use with caution!)" },
      ],
    },
    {
      title: "Undo Operations",
      commands: [
        { cmd: "git restore <file>", desc: "Discard changes in working directory" },
        { cmd: "git restore --staged <file>", desc: "Unstage a file" },
        { cmd: "git reset --soft HEAD~1", desc: "Undo last commit, keep changes staged" },
        { cmd: "git reset --mixed HEAD~1", desc: "Undo last commit, keep changes unstaged" },
        { cmd: "git reset --hard HEAD~1", desc: "Undo last commit, discard changes" },
        { cmd: "git revert <commit>", desc: "Create a new commit that undoes changes" },
        { cmd: "git clean -fd", desc: "Remove untracked files and directories" },
      ],
    },
    {
      title: "Useful Tips",
      commands: [
        { cmd: "git stash", desc: "Temporarily save uncommitted changes" },
        { cmd: "git stash pop", desc: "Apply and remove the most recent stash" },
        { cmd: "git stash list", desc: "List all stashes" },
        { cmd: "git tag <name>", desc: "Create a tag at current commit" },
        { cmd: "git tag -a <name> -m \"message\"", desc: "Create an annotated tag" },
        { cmd: "git show <commit>", desc: "Show details of a specific commit" },
        { cmd: "git cherry-pick <commit>", desc: "Apply a commit from another branch" },
        { cmd: "git rebase <branch>", desc: "Reapply commits on top of another branch" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-black dark:text-zinc-50 sm:text-5xl">
            Git Cheat Sheet
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Quick reference for common Git commands
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section, sectionIdx) => (
            <div
              key={sectionIdx}
              className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h2 className="mb-4 text-xl font-semibold text-black dark:text-zinc-50">
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.commands.map((item, cmdIdx) => (
                  <div key={cmdIdx} className="border-b border-zinc-100 pb-3 last:border-0 dark:border-zinc-800">
                    <code className="block mb-1 font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {item.cmd}
                    </code>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-4 text-xl font-semibold text-black dark:text-zinc-50">
              Quick Workflow
            </h2>
            <div className="space-y-2 font-mono text-sm">
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <span className="text-zinc-400">1.</span>
                <code>git status</code>
                <span className="text-zinc-500"># Check what changed</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <span className="text-zinc-400">2.</span>
                <code>git add .</code>
                <span className="text-zinc-500"># Stage changes</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <span className="text-zinc-400">3.</span>
                <code>git commit -m "message"</code>
                <span className="text-zinc-500"># Commit changes</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                <span className="text-zinc-400">4.</span>
                <code>git push</code>
                <span className="text-zinc-500"># Push to remote</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-6 text-xl font-semibold text-black dark:text-zinc-50">
            Git Hosting Providers
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
              <h3 className="mb-2 font-semibold text-black dark:text-zinc-50">
                GitHub
              </h3>
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                The world's largest code hosting platform. Free for public repos, paid plans for private repos and teams.
              </p>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                github.com →
              </a>
            </div>

            <div className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
              <h3 className="mb-2 font-semibold text-black dark:text-zinc-50">
                GitLab
              </h3>
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                Open-core platform with built-in CI/CD, issue tracking, and DevOps tools. Free tier available.
              </p>
              <a
                href="https://gitlab.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                gitlab.com →
              </a>
            </div>

            <div className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
              <h3 className="mb-2 font-semibold text-black dark:text-zinc-50">
                Bitbucket
              </h3>
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                Atlassian's Git hosting with Jira and Trello integration. Free for small teams.
              </p>
              <a
                href="https://bitbucket.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                bitbucket.org →
              </a>
            </div>

            <div className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
              <h3 className="mb-2 font-semibold text-black dark:text-zinc-50">
                Azure DevOps
              </h3>
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                Microsoft's platform with Git repos, CI/CD pipelines, and project management tools.
              </p>
              <a
                href="https://azure.microsoft.com/services/devops"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                azure.microsoft.com →
              </a>
            </div>

            <div className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
              <h3 className="mb-2 font-semibold text-black dark:text-zinc-50">
                Gitea
              </h3>
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                Self-hosted Git service with a lightweight, open-source design. Easy to deploy.
              </p>
              <a
                href="https://gitea.io"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                gitea.io →
              </a>
            </div>

            <div className="rounded border border-zinc-200 p-4 dark:border-zinc-800">
              <h3 className="mb-2 font-semibold text-black dark:text-zinc-50">
                SourceForge
              </h3>
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                One of the oldest code hosting platforms, focused on open-source projects.
              </p>
              <a
                href="https://sourceforge.net"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                sourceforge.net →
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
