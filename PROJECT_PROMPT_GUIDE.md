# General Prompt Guide — Create a Simple Portfolio Web Project (AI-ready, non-technical)

This file contains a friendly, one-shot prompt and simple instructions anyone can use to ask an AI to create a minimal portfolio site (Next.js style) or a similar static project. It's written so a non-developer can fill placeholders and hand it to any AI assistant.

---

## How to use this guide

1. Read the short checklist below and fill the placeholders (project name, number of items, image filenames).
2. Copy the final section labeled **"Ready-to-send prompt (paste to AI)"** and paste it into the AI you want to use.
3. Ask the AI to create the project files and return them as file diffs, a ZIP, or instructions for download. If your AI supports code patches (apply_patch), request diffs; otherwise ask for a downloadable ZIP or a file listing with full contents.

Notes for non-technical users:

- "Image filenames" mean the names of pictures you will later add (e.g., `page-1.png`). You don't need to upload images right now — the AI will reference those filenames.
- If the AI returns file diffs and you don't know how to apply them, ask it to bundle a ZIP you can download and extract.

---

## Minimal checklist (fill these)

- Project name: MyPortfolio
- Number of projects to include: 7
- Homepage image filename: page-home.jpg
- About page image filename: page-info.png
- List/content image filename: content.png
- Project page images: page-1.png, page-2.png, ..., page-7.png
- Left/right icons: icon-left.png, icon-right.png
- Preferred button color variant for Back button: dark (or white)

You can change names — just update the prompt below accordingly.

---

## What the AI should create (short, plain-language description)

- A minimal web project scaffold (Next.js or plain static HTML) that shows a fullscreen homepage image with two clickable action buttons.
- An About page with a fullscreen image and a top-right back button.
- A Projects page that shows a big image area and a small slider/list of project cards; clicking a card opens a project detail page.
- A Project Detail page for each project that shows the full project image (page-<id>.png), has a top-right Back button, and Prev/Next buttons to navigate between project pages (Prev hidden for the first, Next hidden for the last).
- A reusable Back button component that can be dark (default) or white, and can optionally navigate to a fixed link instead of using “back” behavior.
- Component-scoped styles (CSS Modules) or simple CSS files; keep dependencies minimal (prefer no extra libraries).

---

## Ready-to-send prompt (paste to AI)

Use this exact text — replace placeholders (in ALL-CAPS) with your choices from the checklist above.

"Hello — please create a minimal portfolio web project with the following spec.

- Project name: PLACE_PROJECT_NAME
- Number of projects: PLACE_NUM_PROJECTS
- Images (placeholders only):
  - Homepage: PLACE_HOME_IMAGE
  - About: PLACE_ABOUT_IMAGE
  - Content/list image: PLACE_CONTENT_IMAGE
  - Project images: page-1.png ... page-PLACE_NUM_PROJECTS.png
  - Icons: icon-left.png, icon-right.png

Required features (plain language):

- A full-viewport homepage that displays PLACE_HOME_IMAGE and two visible buttons. Buttons must link to `/projects` and `/about` respectively.
- An About page that displays PLACE_ABOUT_IMAGE and a top-right Back button.
- A Projects page that displays PLACE_CONTENT_IMAGE as main visual and a small slider/list of cards (3 visible at a time). The slider must have Prev/Next controls to move the list. Clicking a card opens `/projects/{id}`.
- Project detail pages at `/projects/{id}` that show the full image `page-{id}.png`, a top-right Back button (variant dark by default), and Prev/Next buttons that navigate to adjacent project pages. Hide Prev on the first item and Next on the last.
- A reusable Back button component with props: `variant` (`dark` default or `white`) and `href` (if provided, navigate to that link instead of back).
- Keep implementation minimal and self-contained. Use plain React/Next.js (or static HTML/CSS/JS if simpler) and only these dependencies: next, react, react-dom (or none if static files). Do not add heavy libraries.
- Reference image filenames in `public/images/` only — do not include binary images.
- Provide component or file-level CSS (CSS Modules or simple CSS files) and a small `styles/globals.css` helper for fullscreen images.

Deliverables (choose one and follow):

- Preferred: return a patch set (file diffs) I can apply directly, or
- Alternatively: return a ZIP download link with the project files, or
- If neither possible, return the full file contents for each file with clear file paths.

Extra notes for the assistant: keep output concise, and include a short README with run steps and a Node version note (>=16.14). If asked by a non-technical user, explain briefly how to apply a patch or extract the ZIP.

Thank you."

---

## Tips for cost / token efficiency when using AI

- Send this prompt once (one-shot). Avoid stepwise back-and-forth unless you need visual tweaks.
- Ask for compressed output (ZIP) or apply_patch diffs rather than very long inline file contents if the AI supports it.
- If you only need a static bundle (no server), ask for static HTML/CSS/JS — it may be smaller than a full Next.js scaffold.

---

File saved at project root: `PROJECT_PROMPT_GUIDE.md`.

If you want, I can now run the one-shot generation using this prompt and produce an apply_patch for a new project — should I proceed?
