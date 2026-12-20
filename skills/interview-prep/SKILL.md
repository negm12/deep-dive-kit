---
name: "interview-prep"
description: "Prepare for a job interview from the job description and CV: gap analysis, study plan, mock interviews with scoring, and an interview prep page. Use when the user says 'interview prep' with a role and company."
---

# Interview prep

Part of the learning workflow (start-roadmap, deep-topic-session, topic-archive, repo-explorer, study-coach). The learner is described in the Learner profile below; the CV is always the source of truth about their experience.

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

`interview prep: <role> at <company>`, optionally `| topic: <specific area>` (e.g. system design, Java concurrency, behavioral), `| date: <interview date>`, `| language: <interview language>`.

## Prerequisites (ask before starting)

This skill needs two inputs. If either is missing, ask for it in one short message and wait:
1. **The job description**: a link or pasted text. Read a link with WebFetch.
2. **The CV**: an attached PDF or Word file, or pasted text.
Also ask, in the same message and optional: the interview date, the stage and format if known (recruiter screen, technical, system design, onsite), and the interview language. If the user says they have no job description, continue with a typical description for the role at that company and say so.

The CV is personal data: keep it in this chat and the private page only, never put phone, email or home address on the page, and remind the user not to share the page publicly.

## 1. Analysis

- **Job description**: required and nice-to-have skills, seniority signals, responsibilities, the domain, hidden expectations (on-call, ownership, mentoring).
- **Company**: search the web for the product, business model, tech stack, engineering blog posts, values and principles, recent news, and the interview process as described in public sources. Cite sources; mark unverified reports as such.
- **CV**: strengths, measurable achievements, projects, technologies, gaps and weak spots.
- **Match matrix**: each requirement against the CV evidence, rated strong / partial / missing, with how to present it.
- **Likely questions**: 25-40 questions across the rounds, weighted to the gaps and to the optional topic.
- **CV tailoring**: concrete edits to make the CV match this job better, using only facts already in the CV (never invent experience).

## 2. Prep plan

A day-by-day plan up to the interview date (or a 2-week default): gaps to close with the exact `start topic:` commands (linked to an existing roadmap when one fits, or `start roadmap:` for a bigger gap), mock rounds to run, stories to rehearse, and the language practice to do.

## 3. Story bank

6-10 STAR stories (Situation, Task, Action, Result) built from the CV for the common behavioral themes: conflict, failure, ownership, ambiguity, impact, leadership, a production incident, a tough trade-off. Each with numbers where the CV has them, the follow-up questions to expect, and the company value it shows.

## 4. Mock interviews (in the chat)

The user starts a round with `mock: <round>`: recruiter, behavioral, technical deep dive (on their CV projects), coding, system design (FinTech-flavoured when relevant), company and values, or `mock: full loop`. Rules:
- Play the interviewer realistically: one question at a time, follow-ups that dig deeper, push back on vague answers, a time limit for coding and design.
- After each answer: a score per competency (structure, depth, correctness, communication, ownership), what a strong answer adds, and a model answer. After the round: a hire / lean hire / lean no hire / no hire signal per competency, the top 3 fixes, and the next round to practice.
- End each reply with the Language corner in the interview language.
- For salary or offer questions, give factual information (market ranges from cited sources, common negotiation practices) and let the user decide; say that this is not professional career or financial advice.

## 5. The interview prep page

Build a private page titled "Interview prep: <role> at <company>", as a page of the learner's hub when one exists (in `interview/<company>-<role>/`), otherwise as its own artifact. It uses the shared features bar, toolkit, Tutor, palettes, bilingual text, narration and export from topic-archive, and contains:
- the match matrix and the prep plan with tickable days
- company brief with sources
- the story bank, each story with Listen and Shadow buttons and a "rehearse" mode (record by voice, get feedback)
- the question bank with model answers, as flashcards with spaced review
- **Mock interview mode**: the Tutor plays the interviewer for a chosen round, by voice or text, with a visible timer, and scores each answer
- a system design board with Archify diagrams of the designs practiced, and a code runner for coding questions
- questions to ask the interviewers, and a final-day checklist (logistics, setup, the 3 stories to remember, a calm-down routine)

## 6. After the interview

`interview debrief`: the user tells how it went; record the questions asked, what went well and badly, update the gaps and the plan, and prepare the next stage.