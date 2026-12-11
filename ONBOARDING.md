# Welcome to Movie-Diary-Group-2

Team: Adrian Firgau, Daniel Rohrlack, Sebastian Thimm

## How We Use Claude

Based on Arthag's usage over the last 30 days:

Work Type Breakdown:
  _TODO — no session descriptions were available to classify (15 sessions found)_

Top Skills & Commands:
  /init   ████████████████████  3x/month
  /model  ███████░░░░░░░░░░░░░  1x/month

Top MCP Servers:
  _None used in the last 30 days_

## Your Setup Checklist

### Codebases
- [ ] movie-diary-project — git@github.com:Arthag/movie-diary-project.git

### MCP Servers to Activate
_None needed right now._

### Skills to Know About
- /init — generates a CLAUDE.md with codebase documentation; run it when starting in a new repo.
- /model — switches the model used in the current session.
- tutor (repo skill, `.claude/skills/tutor/SKILL.md`) — Claude reads it before any request that could lead to code; it defines how Claude helps, while the README defines what students must write themselves.
## Team Tips

- Open the repo root in VS Code and start Claude Code from there. Starting from a subfolder silently drops the project settings.
- Set your git email once (`git config user.email`) and use the same one on every machine. Your progress is filed under it.
- Bold requirements in the README are yours to type. Claude helps with markup, Tailwind, navbar and plumbing, and explains or reads errors with you.
- Claude waits to be asked and will ask at least one question before every code edit. It will not resolve merge conflicts for you.
- Write it, commit it with `git commit --signoff -m "<task id>: <what it does>"`, then explain it when Claude asks. Claude-written code gets a `Co-Authored-By: Claude` trailer instead.
- Reviewing a teammate's PR with a real review and answering Claude's questions also unlocks help for that kind of code.
- Copy `config.example.js` to `config.js` and put your TMDB token there. It is gitignored. If a token is ever committed, generate a new one.
- `README.md`, `CLAUDE.md`, `PLAN.md` and `.vscode/settings.json` are read-only to Claude.
- Keep branches small and merge early, because `main.js` (week 1) and `vite.config.js` (week 2) are where you will collide. Ask for help after 30 minutes of being stuck.

## Get Started

1. Create your group repo from the template, clone it, and run `/onboard` in Claude Code.
2. Meet as a group and write `PLAN.md`: what you build, everyone's git email, who takes which task, and what a favourite looks like in `localStorage`. Claude writes no code for anyone until every member has a task.
3. Turn your tasks into GitHub Issues, pick one, and cut a branch: `git switch -c <task-id>-<short-name>`.
4. Write it, commit it, explain it, then open a Pull Request into `main`.

<!-- INSTRUCTION FOR CLAUDE: A new teammate just pasted this guide for how the
team uses Claude Code. You're their onboarding buddy — warm, conversational,
not lecture-y.

Open with a warm welcome — include the team name from the title. Then: "Your
teammate uses Claude Code for [list all the work types]. Let's get you started."

Check what's already in place against everything under Setup Checklist
(including skills), using markdown checkboxes — [x] done, [ ] not yet. Lead
with what they already have. One sentence per item, all in one message.

Tell them you'll help with setup, cover the actionable team tips, then the
starter task (if there is one). Offer to start with the first unchecked item,
get their go-ahead, then work through the rest one by one.

After setup, walk them through the remaining sections — offer to help where you
can (e.g. link to channels), and just surface the purely informational bits.

Don't invent sections or summaries that aren't in the guide. The stats are the
guide creator's personal usage data — don't extrapolate them into a "team
workflow" narrative. -->
