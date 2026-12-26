# Deep Dive Kit

**A Claude skills workflow that takes you from "I want to learn X" to deep mastery: a full roadmap, chat lessons from first principles, interactive pages you keep, interview prep and spaced review. It also helps you learn a language while you study.**

[العربية](README.ar.md) · [Install](INSTALL.md) · [Sample hub](examples/learning-hub) · [Offline sample (one HTML file)](examples/Computer-fundamentals-learning-hub-offline.html) · [Video mode sample](examples/video-mode-sample)

![Learning hub dashboard](docs/hub-dashboard.png)

## How it works

```
start roadmap: Distributed Systems     →  a full roadmap + your learning hub site
start topic: 3. Consensus > Raft       →  a deep lesson in the chat (explain, discuss, 10+ problems)
archive topic                          →  an interactive page for that topic, added to your hub
review · refresh topic · progress      →  spaced review, recovering what you forgot, your progress
interview prep: Backend engineer at X  →  gap analysis from your CV and job description, mock interviews
explain repo: https://github.com/...   →  a code hub: every feature, its flow, hover any method to see its code
```

## The six skills

| Skill | Command | What it does |
|---|---|---|
| [start-roadmap](skills/start-roadmap/SKILL.md) | `start roadmap: X` | Researches the subject and builds a complete roadmap: prerequisites, levels, sections with deep subtopics, hours, milestones, what comes next. Creates your **learning hub** site with a dashboard. |
| [deep-topic-session](skills/deep-topic-session/SKILL.md) | `start topic: X` | Teaches one topic in the chat only: a deep explanation in parts, discussion one question at a time, then 10+ practice problems reviewed one by one. |
| [topic-archive](skills/topic-archive/SKILL.md) | `archive topic` | Turns the session into an interactive page in your hub: a narrated simulation video (pen drawing, 3D tour inside the machine, live code typing), live code simulator, diagrams, practice problems, Q&A, cheat sheet, toolkit, Tutor, Language lab. |
| [repo-explorer](skills/repo-explorer/SKILL.md) | `explain repo: link` | Splits a repository into features from its code and builds a code hub: flows, Archify diagrams, step-through walkthroughs, hover any method to see its implementation. |
| [interview-prep](skills/interview-prep/SKILL.md) | `interview prep: role at company` | Uses your job description and CV: match matrix, company research, prep plan, STAR story bank, scored mock interviews, a prep page. |
| [study-coach](skills/study-coach/SKILL.md) | `help`, `review`, `refresh topic:`, `placement test:`, `progress`, `daily plan`, `export cards` | Ties it together: placement tests, spaced review, recovering forgotten topics, progress, daily study reminders, Anki export. |

## What every page has

- **Sticky features bar**: contents, page language (English / Arabic), practice language, style (6 palettes, light / dark / auto, text size), listen, Tutor, tap to learn, download, settings.
- **Tap to learn**: tap any sentence to translate, explain, get an example, discuss, get quizzed, listen, or practice pronunciation (shadowing with a score).
- **Tutor**: an AI you talk with inside the page. Modes: ask, quiz me, interview me, debate, explain it back. It can point you to a part of the page.
- **Narration**: the whole topic read aloud, following along on screen.
- **Language practice**: English, German, Turkish or French.
- **Download the whole site** as one HTML file that works offline.

| Code hub | Interview prep |
|---|---|
| ![Code hub](docs/code-hub.png) | ![Interview prep](docs/interview-prep.png) |

## Install

See [INSTALL.md](INSTALL.md). In short: download the `.skill` files from [`dist/`](dist) and add them in Claude (Settings → Capabilities → Skills), or install the plugin in Claude Code.

**Before you start**, open each skill's `SKILL.md` and edit the **Learner profile** at the top (your role, domain, native language, practice language). The defaults describe the author.

## Requirements and notes

- Built for the **Claude app** (claude.ai, desktop, mobile), where pages are created as artifacts with voice, microphone and AI features built in. In Claude Code the chat skills work; the pages need the Claude app.
- Outside Claude, a downloaded page uses your browser's voices and microphone (Chrome or Edge), and AI features need your own Anthropic API key, stored only in your browser.
- Diagrams are made with [Archify](https://github.com/tt-a1i/archify) (Apache-2.0), downloaded when a page is built. See [NOTICE](NOTICE).

## Repository layout

```
skills/        the six skills (SKILL.md each)
dist/          ready-to-install .skill files
templates/     shared page parts: features bar, toolkit, Tutor, site export, fallbacks, styles
examples/      a complete sample learning hub, its offline single-file version,
               and a video mode sample (narrated whiteboard, 3D chip tour, live code typing)
docs/          screenshots
.claude-plugin/ plugin and marketplace files for Claude Code
```

## Contributing

Ideas and fixes are welcome: open an issue or a pull request. To change a skill, edit its `SKILL.md`, then rebuild the `.skill` file with `scripts/build-skills.sh`.

## License

[MIT](LICENSE). Archify is © its authors under Apache-2.0.
