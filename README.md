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

## The AI Tutor (free — no key needed)

The AI Tutor tab has **three engines** you can switch between:

1. **💡 Built-in (free, instant, default)** — answers from the site's own course notes and 689 practice questions. Ask it to explain a topic, show related practice, or say *"quiz me on eigenvalues."* No key, no download, works in any browser. This is what you and your friend get out of the box.
2. **🧠 In-browser AI (free, no key)** — a real chat model that downloads and runs entirely in your browser (via [WebLLM](https://github.com/mlc-ai/web-llm)). Click **Load free AI model** once (~1 GB download). Needs Chrome/Edge with WebGPU. Nothing is sent to any server.
3. **🔑 Your API key (best quality)** — optional. Paste an OpenAI or Anthropic key in ⚙️ settings for top-tier answers. The key stays in your browser and goes only to that provider.

Everything else in the site (guides, in-depth notes, all practice) works with no key and fully offline.

## Formatting & diagrams

Math is rendered with proper symbols — real α, β, θ, ω, π, √, ∫, Σ, ℝⁿ, superscripts (x²), subscripts (v_x → vₓ), and bracketed matrices — by `mathfmt.js`, which converts the notation in the content as the page renders. Key topics include clean diagrams (projectile motion, free-body on an incline, circular motion, SHM, collisions, vector projection, the derivative as a tangent slope, the integral as area, limits, and a linked-list diagram) under `img/`.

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
