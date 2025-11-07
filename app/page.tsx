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

  const commitTypes = [
    { type: "feat", desc: "A new feature" },
    { type: "fix", desc: "A bug fix" },
    { type: "refactor", desc: "Code improvement without behavior change" },
    { type: "docs", desc: "Documentation change" },
    { type: "style", desc: "Formatting or stylistic change" },
    { type: "test", desc: "Add or update tests" },
    { type: "chore", desc: "Maintenance, tooling, config changes" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 font-sans dark:from-slate-950 dark:via-purple-950 dark:to-slate-950">
      {/* Hero Section with Animated Background */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 dark:from-purple-500/20 dark:via-blue-500/20 dark:to-cyan-500/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))] dark:bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.2),rgba(0,0,0,0))]"></div>
        
        <main className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 px-4 py-2 text-sm font-medium text-purple-700 ring-1 ring-purple-500/20 backdrop-blur-sm dark:text-purple-300 dark:ring-purple-400/30">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Quick Reference Guide
            </div>
            <h1 className="mb-5 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-5xl font-bold tracking-tight text-transparent dark:from-purple-400 dark:via-blue-400 dark:to-cyan-400 sm:text-7xl">
              Git Cheat Sheet
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Master version control with this comprehensive guide to Git commands, workflows, and best practices
            </p>
          </div>

          {/* Command Sections Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, sectionIdx) => (
              <div
                key={sectionIdx}
                className="group relative overflow-hidden rounded-2xl bg-white/80 p-6 shadow-lg shadow-purple-500/5 ring-1 ring-slate-200/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10 dark:bg-slate-900/80 dark:ring-slate-800/50"
              >
                <div className="absolute right-0 top-0 h-20 w-20 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br from-purple-400/20 to-blue-400/20 blur-2xl transition-transform duration-500 group-hover:scale-150"></div>
                
                <h2 className="relative mb-5 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-slate-50">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-sm font-bold text-white shadow-md">
                    {sectionIdx + 1}
                  </span>
                  {section.title}
                </h2>
                
                <div className="relative space-y-3">
                  {section.commands.map((item, cmdIdx) => (
                    <div 
                      key={cmdIdx} 
                      className="group/item rounded-lg border border-slate-100 bg-slate-50/50 p-3 transition-all hover:border-purple-200 hover:bg-white dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-purple-700 dark:hover:bg-slate-800"
                    >
                      <code className="mb-1.5 block font-mono text-sm font-semibold text-purple-600 dark:text-purple-400">
                        {item.cmd}
                      </code>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Workflow & Commit Types */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 p-[1px] shadow-xl shadow-purple-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30">
              <div className="relative h-full rounded-2xl bg-white p-8 dark:bg-slate-900">
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-12 -translate-y-12 rounded-full bg-gradient-to-br from-purple-400/30 to-blue-400/30 blur-3xl"></div>
                
                <h2 className="relative mb-6 text-2xl font-bold text-slate-900 dark:text-slate-50">
                  ⚡ Quick Workflow
                </h2>
                
                <div className="relative space-y-3">
                  {[
                    { num: "1", cmd: "git status", desc: "Check what changed" },
                    { num: "2", cmd: "git add .", desc: "Stage changes" },
                    { num: "3", cmd: 'git commit -m "message"', desc: "Commit changes" },
                    { num: "4", cmd: "git push", desc: "Push to remote" }
                  ].map((step) => (
                    <div key={step.num} className="flex items-start gap-3 rounded-lg bg-slate-50/80 p-3 dark:bg-slate-800/50">
                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-sm font-bold text-white shadow-md">
                        {step.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <code className="block font-mono text-sm font-semibold text-purple-600 dark:text-purple-400">
                          {step.cmd}
                        </code>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{step.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 p-[1px] shadow-xl shadow-blue-500/20 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30">
              <div className="relative h-full rounded-2xl bg-white p-8 dark:bg-slate-900">
                <div className="absolute right-0 top-0 h-32 w-32 translate-x-12 -translate-y-12 rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-400/30 blur-3xl"></div>
                
                <h2 className="relative mb-6 text-2xl font-bold text-slate-900 dark:text-slate-50">
                  📝 Commit Types
                </h2>
                
                <div className="relative space-y-2.5">
                  {commitTypes.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-lg bg-slate-50/80 p-2.5 transition-all hover:bg-slate-100 dark:bg-slate-800/50 dark:hover:bg-slate-800">
                      <code className="rounded bg-gradient-to-r from-blue-500 to-cyan-500 px-2 py-0.5 font-mono text-sm font-bold text-white shadow-sm">
                        {item.type}
                      </code>
                      <span className="flex-1 text-sm text-slate-600 dark:text-slate-400">
                        {item.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Conventional Commits Section */}
          <div className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 p-[2px] shadow-xl shadow-purple-500/20">
            <div className="rounded-2xl bg-white p-8 dark:bg-slate-900">
              <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-slate-50">
                💎 Commit Message Format
              </h2>
              <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
                Following Conventional Commits standard
              </p>
              
              <div className="mb-6 overflow-hidden rounded-xl bg-slate-900 p-5 shadow-inner dark:bg-slate-950">
                <div className="mb-1 text-xs font-semibold text-slate-400">EXAMPLE</div>
                <code className="block font-mono text-sm leading-relaxed text-emerald-400">
                  <span className="text-purple-400">feat</span>
                  <span className="text-slate-500">(</span>
                  <span className="text-blue-400">auth</span>
                  <span className="text-slate-500">):</span>
                  <span className="text-slate-200"> add JWT-based login endpoint</span>
                  <br />
                  <br />
                  <span className="text-slate-400">Implements user login using JWT for session handling.</span>
                  <br />
                  <span className="text-slate-400">Updates validation and error responses to improve reliability.</span>
                </code>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50">Rules:</h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {[
                    'Write in present-tense, imperative mood (e.g., "add", "fix", "update")',
                    'Keep the subject line under 72 characters',
                    'Start with a type, optionally followed by a scope',
                    'Include a blank line before detailed explanation',
                    'Avoid emojis, filler words, and redundant phrases'
                  ].map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                      <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Git Hosting Providers */}
          <div className="mt-12 overflow-hidden rounded-2xl bg-white/80 p-8 shadow-lg shadow-purple-500/5 ring-1 ring-slate-200/50 backdrop-blur-sm dark:bg-slate-900/80 dark:ring-slate-800/50">
            <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-slate-50">
              🌐 Git Hosting Providers
            </h2>
            <p className="mb-8 text-sm text-slate-600 dark:text-slate-400">
              Choose the right platform for your projects
            </p>
            
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                { name: "GitHub", desc: "The world's largest code hosting platform. Free for public repos, paid plans for private repos and teams.", url: "https://github.com", color: "from-slate-600 to-slate-800" },
                { name: "GitLab", desc: "Open-core platform with built-in CI/CD, issue tracking, and DevOps tools. Free tier available.", url: "https://gitlab.com", color: "from-orange-500 to-red-600" },
                { name: "Bitbucket", desc: "Atlassian's Git hosting with Jira and Trello integration. Free for small teams.", url: "https://bitbucket.org", color: "from-blue-600 to-blue-800" },
                { name: "Azure DevOps", desc: "Microsoft's platform with Git repos, CI/CD pipelines, and project management tools.", url: "https://azure.microsoft.com/services/devops", color: "from-blue-500 to-cyan-600" },
                { name: "Gitea", desc: "Self-hosted Git service with a lightweight, open-source design. Easy to deploy.", url: "https://gitea.io", color: "from-green-500 to-emerald-600" },
                { name: "SourceForge", desc: "One of the oldest code hosting platforms, focused on open-source projects.", url: "https://sourceforge.net", color: "from-orange-600 to-amber-700" }
              ].map((provider, idx) => (
                <a
                  key={idx}
                  href={provider.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${provider.color}`}></div>
                  
                  <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-slate-50">
                    {provider.name}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {provider.desc}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-medium text-blue-600 transition-all group-hover:gap-2 dark:text-blue-400">
                    Visit site
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 mb-16 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 p-[2px] shadow-2xl shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/40">
            <div className="relative rounded-2xl bg-white p-10 dark:bg-slate-900">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 dark:from-purple-500/20 dark:via-blue-500/20 dark:to-cyan-500/20"></div>
              <div className="absolute right-0 top-0 h-40 w-40 translate-x-16 -translate-y-16 rounded-full bg-gradient-to-br from-purple-400/30 to-blue-400/30 blur-3xl"></div>
              
              <div className="relative text-center">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm dark:bg-white/10">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Learn to Build Apps with AI
                </div>
                
                <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">
                  Ready to Build Apps Without Writing Code?
                </h2>
                
                <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  Learn how to build powerful applications using AI tools and techniques. No coding experience required—just creativity and the right guidance.
                </p>
                
                <a
                  href="https://switchdimension.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/40"
                >
                  <span>Explore Switch Dimension</span>
                  <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
