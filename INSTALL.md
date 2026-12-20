# Install

## 1. Edit your learner profile

Each skill starts with a **Learner profile** block. Set your role, domain, native language, practice language and study time. You can also change the practice language at any time in a chat with `learning language: German`.

## 2a. Claude app (claude.ai, desktop, mobile): recommended

1. Download the six `.skill` files from [`dist/`](dist).
2. In Claude, open **Settings → Capabilities → Skills** and upload each file. (If you edited a profile, rebuild the files first: `scripts/build-skills.sh`.)
3. Start a new chat and type `help`.

The pages use Claude's artifact features (voice, microphone, AI answers, downloads); Claude asks you to allow each one the first time.

## 2b. Claude Code (plugin)

```bash
/plugin marketplace add negm12/first-principles-learning-claude-skills
/plugin install first-principles-learning@first-principles-learning
```

Or copy the folders in `skills/` to `~/.claude/skills/`. In Claude Code the chat skills (`start topic`, `interview prep`, `study-coach` commands) work fully; the interactive pages need the Claude app.

## 3. First steps

```
start roadmap: <a subject you want to master>
placement test: <the same subject>
start topic: <the first command from your roadmap>
archive topic
```

## Using a downloaded page outside Claude

Open the HTML file in Chrome or Edge. Voice and microphone use the browser. For the toolkit and the Tutor, open **Settings** in the page and add your own Anthropic API key (from console.anthropic.com). The key stays in that browser only and is never written into the file. Usage is billed to your API account.

## Diagrams

`topic-archive`, `start-roadmap` and `repo-explorer` download [Archify](https://github.com/tt-a1i/archify) when they build a page (Node.js is available in Claude's workspace). Nothing to install yourself.
