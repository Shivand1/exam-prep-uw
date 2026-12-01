# Exam Prep 👻 — ECE 150 · ECE 105 · MATH 115 · MATH 117

A study website for four University of Waterloo first-year engineering courses:

| Course | Topic | Units | Practice Qs |
|--------|-------|:-----:|:-----------:|
| **ECE 150** | Fundamentals of Programming (C++) | 5 | 20 |
| **ECE 105** | Physics — Classical Mechanics | 9 | 215 |
| **MATH 115** | Linear Algebra for Engineering | 8 | 240 |
| **MATH 117** | Calculus I for Engineering | 9 | 214 |
| | | **31** | **689** |

## Features

- **Switch between all four courses** from the sidebar.
- **Every unit has two views:** a concise **Study Guide** and a thorough **In-Depth** explanation (with every worked example from the textbook).
- **Practice engine** — pick any courses + units + difficulty, and it randomizes questions for you. Every question has a full worked solution.
- **AI Tutor** — a chat tab to ask questions (uses your own OpenAI or Anthropic API key, stored only in your browser; see note below).

## How to open it

### Easiest — the live site (GitHub Pages)
If Pages is enabled, just open the published URL (shown in the repo's **Settings → Pages**, usually `https://<user>.github.io/<repo>/app.html`). Nothing to install.

### Or run it locally
Download/clone the repo, then from inside the folder run a tiny web server (needed because the app loads the `data/*.json` files):

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/app.html> in any browser.

> Opening `app.html` by double-clicking (a `file://` URL) will **not** load the question data in most browsers — use the server or the Pages link above.

## The AI Tutor needs a key

The chat tab talks to a language model, which a static website can't host on its own. Click **⚙️ API settings** in the AI Tutor tab and paste your own API key (from OpenAI or Anthropic). The key is stored only in your browser (`localStorage`) and is sent directly to that provider — never anywhere else. **Everything else works with no key and fully offline.**

## What's in here

```
app.html              the four-course study app (start here)
app.css               styles for the app
data/*.json           all course content + practice questions
index.html            original ECE 150-only guide (links into the app)
ch2..ch6 .html        the original ECE 150 chapter pages
practice-questions.html   original ECE 150 practice set
ECE150_Study_Guide.pdf    printable 106-page ECE 150 guide
```

## Credit

Content is distilled from each course's official notes/textbook for study use:
ECE 150 (Harder, Patel & Dietl), ECE 105 (K. Keshavarzi), MATH 115 (R. Trelford),
MATH 117 (D. Harmsworth) — University of Waterloo. This is a personal study aid.
