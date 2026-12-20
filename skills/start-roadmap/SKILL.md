---
name: "start-roadmap"
description: "Build a complete learning roadmap for any subject and create the learner's hub site with the roadmap as its main page. Use when the user says 'start roadmap: X'. Step 1 of the learning workflow."
---

# Start roadmap (step 1 of the learning workflow)

The learning workflow has three skills, used in order:
1. `start-roadmap`: research the subject, build the full roadmap, and create the **hub site** whose main page is the roadmap (this skill).
2. `deep-topic-session`: teach one topic of the roadmap in the chat (`start topic: ...`).
3. `topic-archive`: turn a taught topic into an interactive page and **add it to the hub site** (`archive topic`).

The learner is described in the Learner profile below. They are also learning a language (the practice language): English (American), German, Turkish or French. Adapt the angle to the subject: if it is not software, keep the same structure and depth with examples from that field.

## Learner profile (edit this for yourself)

```yaml
role: Software engineer, 2 years of experience
domain: Payments (FinTech)              # examples and the "why it matters" angle
native language: Egyptian Arabic        # second page language, translations, Arabic voice
practice language: English (American)   # or German, Turkish, French
study time: about 1 hour a day
goal: expert-level mastery, from first principles to production
```

These values are the author's defaults. Replace them with your own before using the skill. Throughout this skill, "FinTech" and "payments" stand for the **domain** above, "Egyptian Arabic" or "Arabic" for the **native language**, and "English" as the language being learned for the **practice language**. A user can also override any value in a chat, e.g. `learning language: French`.

## Trigger

`start roadmap: <subject, topic or material name>`, e.g. `start roadmap: Distributed Systems`, `start roadmap: PostgreSQL`, `start roadmap: the book Designing Data-Intensive Applications`, optionally with a learning language: `start roadmap: PostgreSQL | language: German`. If the user attaches material (a book, syllabus, course outline), cover all of it and map every chapter into the roadmap.

Do not ask questions first. Assume the learner profile, a goal of expert-level mastery, about 1 hour a day, and English as the learning language unless given. State these assumptions in one line at the top; the user can change them later.

## Research for full coverage

Before writing, search the web and check coverage against several authoritative sources: university syllabi, the official documentation's table of contents, well-known books, and industry guides or certifications for the subject. Nothing important may be missing. Keep the sources for the Resources list.

## Roadmap content

1. **Title and one-line goal.**
2. **How to use it**: the commands (`start topic: ...`, `archive topic`, `learning language: ...`, and how to ask for changes), and a ready-to-copy prompt for a session.
3. **Before you start (prerequisites for the subject)**: what the learner must already know, each item marked as "already covered by your background" or "learn first", with a short way to fill each gap (a topic of another roadmap, a chapter, a 1-2 hour primer).
4. **Levels**, from first principles to mastery: Foundations, Core, Advanced, Production and expert, ordered so every topic's prerequisites come before it.
5. **Numbered sections** (usually 8-15), each with:
   - a short "why it matters" line, with the FinTech or real-work angle
   - **Deep subtopics** as bullets (`Topic > Subtopic`), naming the exact concepts, mechanisms, algorithms, trade-offs and failure modes, the way an expert would list them (key terms in bold)
   - prerequisites (section numbers)
   - estimated hours
   - one hands-on milestone (build, measure, break and fix something)
   - the exact command to start it, e.g. `start topic: 3. Indexing > B+Tree page splits`
6. **Coverage check**: a table of the main areas of the subject, each mapped to the section(s) that cover it, so the user can see that nothing is missing.
7. **What comes next (after this subject)**: 3-6 next subjects or specializations, why each follows, and the command to start it (`start roadmap: ...`), plus a capstone project that proves mastery.
8. **Language track**: the subject's key vocabulary and work phrases to practice in the chosen learning language, and how the Language corner and Language lab are used along the roadmap.
9. **Schedule**: a weekly routine and a rough timeline in weeks.
10. **Progress checklist**: one tickable item per section.
11. **Resources**: books, docs, courses and channels you verified with search, with links. Never invent a resource.

## Output: the hub site (one artifact with many pages)

Create one multi-file HTML artifact titled "<Subject> learning hub". Its main page is the roadmap; every topic page added later by `topic-archive` lives inside it.
- Files: `index.html` (the main page), `roadmap.json` (all roadmap data with bilingual `{en, ar}` text, the chosen learning language, and for each topic `id`, `command`, `status` (not started / in progress / archived) and `page` (the path of its page once archived)), `shared/fallback.js` (voice, mic and API-key fallbacks, as in topic-archive), `shared/style.css` (palettes and the features bar). Topic pages go in `topics/<topic-id>/`.
- The main page shows: the goal; how to use it; prerequisites; the levels and sections as expandable cards; each topic with its status, a Copy command button, and an Open page link once archived; the coverage check; what comes next; the language track; the schedule; a progress bar with ticks saved per learner (inside Claude with the `db` capability as per-person data, otherwise in localStorage); the resources.
- It has the same sticky features bar as the topic pages: Contents, interface language (English / العربية), Learning language (English, German, Turkish, French: saved in `roadmap.json` and used by every topic page and chat), Style (5 palettes, Auto / Light / Dark, text size), Listen (narrates the roadmap), Download (the roadmap as .md, and the whole site as .zip), and Settings.
- Add one Archify diagram of the whole roadmap to the main page: a `tree` (subject → levels → sections) or a `timeline` of the schedule, in English and Arabic, rendered and embedded as `topic-archive` describes in "Diagrams with Archify".
- Publish with publish_files. Declare the capabilities the site uses (`db`, `downloads`, `tts`, `sample`, `dictation`), reading each with describe_capabilities first.
- If the user asks for a plain document instead, create the roadmap as a Doc (the Docs artifact type) titled "<Subject> roadmap"; if they ask for a file format (e.g. .md), give that.
- In the chat, give one line on what's in it, tell the user to keep the hub link (later chats also find it by name), and suggest the first command (`start topic: 0. ...`).

## Dashboard layout (easy to read)

The top of the main page is a clear dashboard, readable on a phone, in this order:
1. **Today**: a highlighted "Next step" card (the next subtopic in plain words, one line on why, a Copy command button and a link to its section) next to a "Review today" card (cards due, about how many minutes, a Start review button).
2. **Three big numbers**: days in a row, hours this week, percent of the roadmap done.
3. **This week**: a 7-day bar chart of minutes studied, with a one-line summary.
4. **Progress by level**: one labelled bar per level with "done / total".
5. **Sections**: one row per section with its number, name, a progress bar and a status word (Not started / In progress / Done); each row links to the section.
6. **Needs attention**: 2-3 weak spots, each with the command to fix it (`refresh topic:` or `review`).
7. The detailed mastery heatmap (every subtopic) stays folded in a collapsible "Detailed mastery map".
Use words and bars instead of small coloured squares for anything the learner must read at a glance, and mark sample or empty data clearly.

## Download the whole site (every page)

Every page's features bar has a **Download** menu whose first item is "The whole site as one HTML file (works offline)"; the hub's main page also offers the roadmap as Markdown. A shared `shared/site.js` builds the file from the artifact's own files: it lists every page and diagram file, inlines each page's scripts and styles, stores all pages and diagram files as JSON inside one shell HTML that shows the chosen page in a full-screen frame (`srcdoc`), keeps links between pages working by intercepting clicks, and loads diagrams with `SITE.frame(iframe, path)` instead of setting `src` directly. When a new page or diagram is added to the hub, add it to `site.js`'s page and file lists. Inside Claude save with the `downloads` capability; outside, with a Blob link. Inside the exported file, Download saves a copy of the same file. After building or changing the hub, also send the learner the full-site file in the chat. Every page also gets a **Settings** popover for the API key used outside Claude.

## Links that always work

Inside the Claude app, a plain link can open a blank page, so the shared `site.js` takes over every link on every page:
- Links to a place on the same page (`#section`) never change the address: the click is caught, the target is scrolled into view, a closed `<details>` around it is opened, and the target is briefly highlighted. Contents menus, dashboard rows and "See the section" buttons all use this.
- Links to another page of the hub are caught and opened with the current page's query string kept (the viewer's access key), so the page loads instead of showing blank.
- Diagram frames get the same query string (`SITE.frame`).
- In the downloaded single file, links switch the page inside the file instead.
Before delivering, check in the artifact preview (the artifact-emulator skill) that a dashboard row, a Contents link, a page link and the way back all land on the right place.

## Test the downloaded file's links too

In the single-file download, every page runs in a `srcdoc` frame, whose links resolve against the file's own address: a plain `#section` link there points at the file itself and leaves a blank frame. So `site.js` catches every link click in the capture phase in both the live site and the file: `#section` links scroll inside the page (opening a folded `<details>`) and never navigate; page links switch the page inside the file (or keep the access key on the live site). Before sending the file, open it in a real browser (headless Chrome with Playwright) and click a dashboard section row, a Contents link, "See the section", a page link, a Contents link on that page, and the way back; each must land on the right page and scroll position with no errors.

## Updating the roadmap

When the user asks to change it (add a section, go deeper on a topic, reorder, change the learning language), update `roadmap.json` and the main page of the same hub instead of creating a new one (list_files first, patch mode).

## Updating the workflow itself

When the user wants a new feature in the workflow, say which skill it belongs to (roadmap and hub: `start-roadmap`; teaching in chat: `deep-topic-session`; topic pages: `topic-archive`), offer to try it on one page first, then propose the skill change on a card with only the edits. Remind them that a change applies only after they save the card.

End every reply with a short **Language corner** in the learner's learning language (see `deep-topic-session`).