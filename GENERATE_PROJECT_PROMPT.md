# One-shot prompt to generate the Next.js portfolio project

Below is a single-shot prompt you can paste to an assistant (or reuse later) to generate a project similar to the one we built. It is optimized for a single apply_patch output and minimized token overhead.

---

Create a Next.js project (apply_patch diffs only) that matches the following specification. Output must be only V4A apply_patch diffs for the files to create or update.

Requirements:

1. Scaffold minimal Next.js app with files: `package.json` (engines >=16.14), `next.config.js`, `pages/_app.js`, `pages/index.js`, `pages/about.js`, `pages/projects.js`, `pages/projects/[id].js`, `components/FullscreenImage.js`, `components/Home.js`, `components/About.js`, `components/Projects.js`, `components/ProjectDetail.js`, `components/BackButton.js`, CSS module files for components, and `styles/globals.css`. Add `public/images/` referenced filenames only (no binaries).

2. `FullscreenImage` component: displays a full-viewport image via an `<img>` tag (`/images/<file>`) and accepts `children` overlays.

3. `Home` page: uses `/images/page-home.jpg`, shows two responsive action buttons (percent-positioned). Buttons: one navigates to `/projects`, one to `/about`. Use `/images/icon-right.png` for icon.

4. `About` page: uses `/images/page-info.png` and shows `BackButton` top-right.

5. `Projects` page:

   - Shows `/images/content.png` as main content image area.
   - Overlay three visible numeric indices (visible=3) computed from current slider offset; odd indices sit at top, even at bottom.
   - Slider: viewport + track showing 3 cards at once; prev/next buttons change offset; clicking a card navigates to `/projects/{id}`.

6. `ProjectDetail` (dynamic route `/projects/[id]`):

   - Renders full image `/images/page-<id>.png` (id from route).
   - Shows shared `BackButton` at top-right.
   - Shows `prev` and `next` navigation buttons that navigate to the adjacent project IDs and update the URL; hide `prev` when viewing the first project and hide `next` when viewing the last.
   - Default `total` = 7 (can be made dynamic by reading a sample array).

7. `BackButton` component:

   - Props: `variant` (`'dark'` default, `'white'`), `href` (if provided navigate to it; internal via `router.push`, absolute via `window.location.href`), `onClick` (overrides default behavior).
   - Styled via `BackButton.module.css` with `.dark` and `.white` variants.

8. Use CSS Modules for component styling and keep `styles/globals.css` for small helpers (fullscreen wrapper, `.image-wrap`, `.fs-img`).

9. Keep dependencies minimal: `next`, `react`, `react-dom`.

10. Add a `README.md` with run steps and Node engine note.

Output rules (cost/token optimized):

- Return only apply_patch diffs in V4A format.
- Avoid verbose explanations in the assistant output; keep code minimal but functional.
- Do NOT include binary images — reference filenames in `public/images/` only.
- Use deterministic configuration: temperature 0 (if configurable) and limit tokens where possible.

Suggested run steps after applying patches:

```bash
npm install
npm run dev
```

---

End of prompt. Paste this entire file content to any assistant session to recreate the project scaffold with a single apply_patch output.
