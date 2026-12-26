---
name: "topic-archive"
description: "Build the interactive, animated, bilingual HTML page for a topic already taught in the chat and add it to the learner's hub site. Use when the user says 'archive topic', 'generate the doc' or asks for the topic page."
---

# Topic archive (page generation)

Turns a topic session from the chat (taught with `deep-topic-session`) into ONE interactive HTML artifact the learner keeps, reviews and exports. The learner is described in the Learner profile below.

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

## Trigger and source

- Run only when the user asks: "archive topic", "generate the doc", "build the page", etc. It can run after any phase: build from what the chat has covered so far, and fill the rest of the topic's scope at the same depth.
- Source = this conversation: the explanations, the user's questions and answers, the corrections, and every practice problem with the user's attempt and the reviewed solution. If the user names an existing archive page, update that artifact instead of creating a new one.

## Add the page to the learning hub site

Every topic page is a page of the learner's hub site (one multi-file artifact titled "<Subject> learning hub", created by `start-roadmap`), so all chats build one site.
- Find the hub: use the link if the user gives one; otherwise list_artifacts with query "learning hub" and pick the one for this subject (ask if several match; if none, create the hub first as `start-roadmap` describes).
- Call list_files on the hub, then publish the topic with publish_files in patch mode under `topics/<topic-id>/` (`index.html`, `content.js`, `app.js`), loading the shared `../../shared/fallback.js` and `../../shared/style.css`.
- Update the hub's `roadmap.json`: set the topic's `status` to "archived" and its `page` to `topics/<topic-id>/index.html`. The main page then shows an Open page link for it.
- Every topic page has a "Roadmap" button at the start of its features bar linking back to `../../index.html`, plus Previous and Next topic links when those pages exist.
- The learning language comes from `roadmap.json` (English, German, Turkish or French) and drives the page's Language lab and Language corner lines.
- Only if the user asks for a standalone page, create a separate artifact instead.

## Page sections (same structure and style every time)

0. **Full written explanation (deep, not just main ideas)**: 10-15 sections covering every subtopic at expert depth: why it exists, internal mechanism, exact numbers and definitions, worked examples, figures (SVG), tables, code, history where useful, trade-offs, edge cases, misconceptions, and a FinTech section. A contents row links to each section; each section has its own Listen button.
1. **Video mode (narrated simulation video)**: built as described in the "Video mode" section below: a narrated video whose pictures follow the words, mixing whiteboard drawing, a 3D tour for hardware or system internals, and live code typing.
2. **Live execution simulator**: the user picks an operation and enters their own values, then watches real code (Java-like) run line by line:
   - code panel with the current line highlighted
   - the data drawn in the topic's natural form (memory cells with index and address, gates, nodes, pages, packets), values that pop when written
   - named pointers (i, k, lo, hi, mid, head, ...) moving over it
   - a live variables panel
   - cost counters that make the complexity visible (steps, reads, writes, gates, delays...)
   - controls: Run, Step, Pause/Resume, Finish, Reset, Random, speed
   - realistic errors (out of bounds, precondition not met)
   Implement each operation as a generator that yields frames (line, variables, snapshot, highlights, message); precompute, then play back.
3. **Practice problems**: every problem from the chat with its own step-by-step simulation of the solution on sample input, plus final code, complexity, and the user's attempt with the review notes.
4. **Discussion Q&A**: the recorded questions, the user's answers, and the corrected understanding.
5. **Cheat sheet**: key facts, a costs/complexity table, pitfalls, FinTech notes.
6. **Selection toolkit (whole page)**: selecting any text (long-press on phones) shows a floating menu next to it (a bottom sheet on narrow screens):
   - **Translate**: Egyptian Arabic plus simpler, more formal and more natural American English versions (Arabic selections get English translations).
   - **Explain simpler**: plain words with a tiny example.
   - **Example**: a code or FinTech scenario.
   - **Discuss**: a multi-turn popup chat seeded with the selection and its section. Each reply ends with one follow-up question, plus an "English corner" line when the user's English needs fixing.
   - **Quiz me**: one question graded in the popup, then a harder one.
   - **Listen**: normal, slow, word by word with highlighting, repeat, stop.
   - **Shadow it**: listen, record, word-match score, one pronunciation tip (flap T, linking, word stress...).
   Every Claude answer gets separate English and Arabic listen buttons. Close with Escape, a close button or a tap outside.

## Sticky features bar (all page options in one place)

A bar fixed to the top of the screen while scrolling (`position: sticky; top: 0`), with a thin reading-progress line under it. It holds every page option, as icon buttons with labels (labels hidden under 640px, the row scrolls sideways on phones, 44px targets):
- **Contents**: popover listing every section; tapping one jumps there.
- **Language**: English / العربية switch.
- **Style**: popover with:
  - **Colors**: 5 palettes shown as swatches: Rose (#ffe3dc / teal #0d7680 / claret #990f3d), Ocean (#e3eef7 / #1f5fa8 / #c2410c), Forest (#e6efe4 / #2f6b3a / #9a3412), Sand (#f4ecdf / #8a5a00 / #7c2d92), Mono (white / red #e4002b / black). Each has a matching dark version through `light-dark()`.
  - **Mode**: Auto (follows the viewer's theme) / Light / Dark, set with a `data-mode` attribute that overrides `color-scheme`.
  - **Text size**: A− / A / A+ through a `--scale` CSS variable.
- **Listen**: play / pause / resume the whole-topic narration (the icon changes with the state).
- **Voice**: popover with the narration speed (0.8x / 1x / 1.25x) and "read one section" links.
- **Download**: the single-file HTML export.
- **Settings**: which features work in this browser, and the API key for use outside Claude.
All choices (language, palette, mode, size) are remembered in localStorage. Popovers close on Escape, on a tap outside, or when another one opens. `html { scroll-padding-top }` keeps section headings visible below the bar.

## Sticky features bar (all page options in one place)

A bar fixed to the top while scrolling (`position: sticky; top: 0`), with a thin reading-progress line under it. Icon buttons with labels (labels hidden under 700px; the row scrolls sideways on phones; 44px targets):
- **Contents**: popover listing every section, the simulator and the English lab.
- **Language**: English / العربية.
- **Style**: Colors (5 palettes as swatches: Rose, Ocean, Forest, Sand, Mono, each with a dark version through `light-dark()`), Mode (Auto / Light / Dark through a `data-mode` attribute that overrides `color-scheme`), Text size (A− / A / A+ through a `--scale` variable).
- **Listen**: play / pause / resume the whole-topic narration.
- **Voice**: narration speed, Stop, and "read one section" links.
- **Tap to learn** (on by default): tapping any sentence (p, li, headings, captions, table cells) picks the sentence under the finger (`caretRangeFromPoint`, cut at . ! ? ؟), flashes it, and opens the toolkit menu. This is the main way to open the toolkit on phones and inside the Claude app, where text selection may not work. Text selection still works too. Ignore taps on controls, code and SVG; ignore the `selectionchange` that a tap causes.
- **English**: jumps to the English lab.
- **Download** and **Settings**.
All choices are remembered in localStorage. Popovers close on Escape, a tap outside, or when another opens. `html { scroll-padding-top }` keeps headings below the bar. Short status messages show as a toast.

## English lab (a section of the page)

Four tabs, content written for the topic in `content.js` (`ENG = {words, phrases}`):
- **Words**: 15-20 key technical words of the topic, each with IPA, a stress/pronunciation tip in plain letters (e.g. "LAY-tun-see, flap T"), the Arabic meaning, an example sentence from the topic, and Play / Slow / Shadow buttons. **Practice cards**: flashcards with Show meaning, Got it / Again and a 0-5 level per word saved in localStorage (lowest level first).
- **Listen and type**: plays a random 6-18 word sentence from the English explanation (normal or slow); the learner types it; Check shows a word-by-word diff and a score.
- **Speak about it**: pick a section, explain it by voice (dictation) or typing as in a stand-up or interview; Claude returns Score /10, Corrected version, 3 Fixes (wrong -> right, why), Better words, Technical check, and a Model answer with a Listen button.
- **Phrases**: 8 work phrases for meetings, code reviews, stand-ups and interviews tied to the topic, with Arabic meaning, Play / Slow / Shadow.

## Localization (English and Arabic)

A language button switches every string (explanation, captions, simulator messages, cheat sheet, Q&A, toolkit labels) between English and Egyptian Arabic, keeping technical terms in English. Default to the browser language (Arabic if it starts with "ar"), remember the choice, set `lang` and `dir="rtl"` for Arabic, use IBM Plex Sans Arabic for Arabic text, and keep code, SVG figures and truth tables left-to-right. Toolkit answers follow the page language.

## Narration

The Listen button reads every section in the page language. Speak ONE line per `speak()` call in a loop (await each), and before each line highlight that paragraph and scroll it to the center of the screen, so the page always follows the voice whatever `onLine` support exists. Pause / Resume use `pause()` / `resume()`; Stop cancels the loop with a token and calls `stop()`. Ignore the `idle` state between lines while the loop runs.

## Export: one HTML file with every feature

- A "Download HTML" button builds a single self-contained file (fetch the page's own files and inline them). Inside Claude save with the `downloads` capability; outside, use a Blob link. Also send that single file to the user in the chat after building.
- `fallback.js` makes everything work outside Claude: voice via the browser's `speechSynthesis` (en-US / ar-EG voices, line by line with highlighting); microphone via `SpeechRecognition` (Chrome/Edge); Claude answers via the learner's own API key entered in a Settings panel (stored only in localStorage, never written into the file; fetch to https://api.anthropic.com/v1/messages with headers x-api-key, anthropic-version 2023-06-01 and anthropic-dangerous-direct-browser-access: true). Settings shows which features work in the current browser.
- Inside Claude, always prefer the built-in capabilities.

## Implementation

- Files: `index.html` (markup and CSS), `content.js` (all bilingual content as `{en, ar}` objects), `fallback.js`, `app.js` (logic). Publish with publish_files.
- Capabilities: read `sample`, `tts`, `dictation` and `downloads` with describe_capabilities before coding. For a new page publish first, then declare `{sample:{}, tts:{}, dictation:{}, downloads:true}`; when adding one to an existing page, declare first, then publish. If `claude.use(name)` resolves `null`, use the fallback or hide the button.
- Claude prompts are memoryless: always include the topic, selected text, section text, learner profile, page language and the answer format. Use `modelTier: "default"`, `cache: false` for chats, stream with `onText`, and insert answers with textContent only. On `rate_limited` show a short message; never retry in a loop.
- Design: Libre Franklin; colors come only from the CSS variables of the selected palette (--bg, --paper, --ink, --soft, --acc for active/highlight, --acc2 for pointers/warnings, --rule); default palette Rose. Works at 360-400px wide, 44px touch targets, honors prefers-reduced-motion and light/dark themes. Title: "<Topic> animated lesson".
- Before delivering, test with jsdom: every simulator operation, every problem simulation, both languages, narration, toolkit flows with fake capabilities, and the single-file export outside Claude with no capabilities.

## Tutor: an AI you can talk with inside the page

A **Tutor** button in the features bar opens a chat panel (side panel on wide screens, bottom sheet on phones) available at any time, not only from a selected sentence.
- **Knows the whole topic**: every prompt includes the topic name, the section headings, the text of the section the learner is looking at (or that the tutor last pointed to), the practice problems, the learner's word-card levels and Q&A history, plus the learner profile and the page language. Keep the context under about 6,000 characters by sending only the relevant sections.
- **Leads as well as answers**: start modes the learner can pick: Ask me anything, Quiz me on this section, Interview me (the tutor plays a tech lead or interviewer), Debate (the tutor argues the opposite and the learner defends), Explain it back (the learner explains, the tutor finds gaps). Each reply ends with one question for the learner and pushes back when the learner is wrong.
- **Points around the page**: the tutor may add one action line at the end of a reply, `ACTION: goto <section-id>` or `ACTION: lab <operation> A=<0|1> B=<0|1>` (or the topic's simulator equivalent). The page strips that line from the text, shows a button ("Show me" / "Run it"), and on tap scrolls to and highlights the section or sets up and runs the simulator.
- **Bilingual and spoken**: replies follow the page language (Egyptian Arabic with English terms, or American English). Every reply has Listen buttons (English and Arabic); the learner can answer by mic (dictation) or typing. When the learner writes in English, the reply ends with an "English corner:" line.
- **Remembers**: keep the conversation in the page and save it per learner (inside Claude, with the `db` capability as per-person data; outside Claude, in localStorage), so it continues next time. Offer "New conversation" and "Clear history". Send only the last 20 messages each turn, plus a short running summary of older ones.
- **Limits shown honestly**: on `rate_limited` show a wait message; outside Claude it needs the API key from Settings.
- Implement with `sample` (inside Claude) or the fallback API call (outside), `modelTier: "default"`, `cache: false`, streaming with `onText`, answers inserted with textContent only. Read the `db` capability with describe_capabilities before using it, and declare it with the others.

## Language lab: learn the language you choose

The English lab becomes a **Language lab** with a selector for the learning language: English (American), German, Turkish or French (default from `roadmap.json`, changeable on the page, remembered). `content.js` holds the lab content for all four: for each key word, the term in each language with IPA, a pronunciation tip, the Arabic meaning and an example sentence; and each work phrase in each language. Voice and dictation use the matching locale (en-US, de-DE, tr-TR, fr-FR). Listen and type uses sentences in the chosen language; Speak about it asks Claude for feedback on what the learner said in that language; the Tutor and the Discuss popup add their corner line in it.

## Diagrams with Archify

Use Archify (https://github.com/tt-a1i/archify, Apache-2.0) for the page's explanatory diagrams. It renders interactive, self-contained HTML diagrams: architecture, workflow, sequence, data flow, lifecycle, ERD, class, tree, timeline and waterfall.
- Get it: `git clone --depth 1 https://github.com/tt-a1i/archify.git` into a separate folder (e.g. `ext/`), then run its CLI by path from your working folder: `node <path>/archify/archify/bin/archify.mjs doctor`. Read its `archify/SKILL.md` and run `guide --draft <type>` before writing a diagram.
- Pick 2-4 diagrams that carry the topic: a tree of layers, a workflow with its guard and failure paths, a sequence for protocols, an ERD for data models, a timeline for history. Choose the type that fits the shape (the same rule as the rest of the page).
- Write each diagram twice, English (`meta.locale: "en"`) and Arabic (`"ar"`, Archify's interface is translated too), with short labels and the key guard or failure path on the canvas. Render with `finalize <type> <file>.json <file>.html --json --no-update-notice`; fix every error it reports. If it refuses to overwrite an old `*.browser-check.json`, delete the old `*.browser-check.json` and `*.finalize*.json` files and rerun.
- Look at each result (headless Chrome screenshot, if available) before using it.
- Add the diagrams to the hub site as `topics/<topic-id>/diagrams/<name>-<en|ar>.html`. In the page, embed each with an `<iframe>` (about 70-78vh tall, `loading="lazy"`) whose `src` follows the page language, plus an "Open the diagram full size" link under it. Add a small credit line: "Diagrams made with Archify (Apache-2.0)" with the repository link.
- The single-file export cannot contain the diagram files: there, replace each iframe with Archify's SVG export (`export-svg <type> <file>.json <stem> --theme light`) inlined as an image, or a link to the hub page.
- Archify keeps its own light/dark switch inside each diagram; the page's Style palettes do not recolor it.
- When the skills are published on GitHub, keep Archify as an external dependency (cloned at build time) with its license notice in the README, rather than copying its code.

## The toolkit is required on every page

Every page built by this workflow (topic pages, the hub's main page, and any sample or demo page) must include the selection toolkit with Tap to learn. Never ship a page without it.
- Use one shared, self-contained `toolkit.js` (in the hub: `shared/toolkit.js`), configured by `window.TK = { topic, lang: () => page language, target: () => learning language }`. It injects its own styles, menu and panel; it uses `sample`, `tts` and `dictation` inside Claude and `fallback.js` outside.
- The features bar has a "Tap to learn" button (`id="b-tap"`), on by default. The page shows a hint near the top: "Tap any sentence to translate, explain, discuss, quiz or listen."
- When the page language changes, dispatch `document.dispatchEvent(new Event('langchange'))` so the toolkit relabels itself.
- Declare `sample`, `tts` and `dictation` (plus `downloads` and any others) on the artifact.
- Before delivering, test with jsdom that tapping a paragraph opens the menu with all 7 actions, and that Translate returns an answer with fake capabilities.

## More practice and study tools on every topic page

- **Code runner**: practice problems that need code get an editor and a Run button. JavaScript runs in a Web Worker; Python runs with Pyodide (pinned version from cdn.jsdelivr.net/pyodide). Each problem has hidden test cases; Run shows passed / failed per test with the input, the expected and the actual output, and a time limit. Java-style problems are shown in Java and also accepted in JavaScript or Python.
- **Mind map**: an Archify `tree` of the whole topic (sections, subtopics, key terms), in English and Arabic, at the top of the page.
- **Story video**: when the topic has a clear flow, an Archify story video (`story video ... output.mp4`) of the main diagram, added to the hub and offered for download.
- **Exports**: flashcards as an Anki-ready CSV, the cheat sheet as Markdown, and the whole page as the single HTML file (all through the `downloads` capability).
- **Progress**: quiz scores, card levels, problem results and time spent are saved to the hub's progress data (see study-coach), so the hub's dashboard and spaced review include this topic.

## Default design and the two language buttons

- **Modern default design**: Inter for Latin text (IBM Plex Sans Arabic for Arabic), a cool off-white ground #f4f6fb with white cards (dark: #0b0f17 with #131a27 cards), ink #0b1220, vivid blue accent #2563eb (dark #7aa7ff), rose for warnings #e11d48, hairline borders #e3e7ef, 20px corner radius, soft shadows, a faint accent glow behind the page header, pill buttons. The palette list is Modern (default), Classic rose, Ocean, Forest, Sand and Mono; style choices use the shared keys `hub-pal`, `hub-mode`, `hub-scale` and `hub-lang`, so every page of the hub looks the same.
- **Keep the two language controls clearly different**: the **page language** button (globe icon) switches the whole page between English and Arabic. The **practice language** button is labelled "Practice: <language>" and opens a list (English, German, Turkish, French, each also in its own name) with a note that it does not translate the page; choosing one closes the list, shows a toast that explains what changed, and updates visible content right away (the hub's "phrase of the day" practice card, the Language lab, the toolkit and the Tutor). Never leave a selection with no visible effect.
- Voice uses the practice language's locale (en-US, de-DE, tr-TR, fr-FR) inside Claude and in the browser fallback.

## Video mode: a narrated simulation video on every topic page

The animated lesson is a video the learner plays: a voice reads the script line by line, the caption lights up word by word (karaoke), and the picture shows exactly what is being said at that moment. Each topic gets 3-5 chapters of 2-5 lines, using whichever of these scene kinds fit the content:
- **Whiteboard (pen drawing)**: SVG paths drawn with `stroke-dashoffset` while a small pen icon rides the tip of the stroke (`getPointAtLength`). Draw the shapes, wires and labels as they are named, then write the values (1/0, numbers, arrows) by hand with the pen. Color state changes as they are said (e.g. a wire turns accent blue for 1, gray for 0). Use for concepts, logic, data structures and flows.
- **3D tour (inside the machine)**: for hardware, OS and system internals, a three.js scene (cdnjs, pinned version) where the camera flies in from the outside (board, chip, die) to the parts being explained: transistors switching, bits moving along a bus between memory and the ALU, cache lines, packets between servers. Camera keyframes per line, eased; the learner can drag to orbit. If WebGL is not available, show a 2D canvas version of the same scene automatically. Keep the scene light (instanced meshes, no textures) so it runs on phones.
- **Code typing**: the code is typed character by character with a blinking caret, with syntax colors once a line is complete; then the running line is highlighted, the variables panel fills in as each value is assigned, and the console prints the output.

How it works:
- The script is data in `content.js`: chapters of lines, each `{en, ar, r(p)}`, where `r(p)` draws the picture for progress p from 0 to 1. To jump anywhere, reset the chapter and replay `r(1)` for every earlier line, then `r(p)` for the current one, so seeking is always correct.
- One clock drives the video: progress grows with time divided by an estimate of the line's length (about 360 ms per English word, 430 per Arabic word, divided by the speed). While the voice is still speaking, hold progress below 1; when the voice ends, finish the line quickly, pause about 0.4 s, then go to the next line. With no voice (muted, unavailable or refused), the clock alone plays the video with captions.
- Voice: `tts` inside Claude, one `speak(line, {language, rate})` per line with a generation token so skipped lines never keep talking; pause/resume with the video. Outside Claude, `speechSynthesis` (en-US / ar-EG), using `onboundary` word positions for the karaoke when available.
- Controls: Play/Pause, Restart, previous/next line, chapter buttons, a clickable progress bar, narration language (English or Arabic, with the other language as a subtitle line), speed (0.75x / 1x / 1.25x), Sound on/off, and Space / arrow keys. The caption area is `aria-live`.
- Honor `prefers-reduced-motion` (no flicker, no caret blink, instant scene changes) and both themes; 44px controls; works at 360-400px wide.
- Before delivering, play the whole video in headless Chrome (muted) and look at a screenshot from each chapter, with three.js served locally if the network blocks the CDN.
- The single-file export includes the video; it loads three.js from the CDN when online and falls back to the 2D version when offline.

A working sample is in this repo at `examples/video-mode-sample/`.

## Delivering

One line on what the page contains, the single HTML file sent in the chat, and a note that outside Claude the AI features need the user's API key in Settings. End with a short **English corner** for the user's last message.