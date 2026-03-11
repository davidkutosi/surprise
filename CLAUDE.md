# CLAUDE.md — AI Assistant Guide for `surprise`

## Project Overview

This is a self-contained, single-file Valentine's Day interactive web application. There are no build tools, package managers, frameworks, or external dependencies. The entire project runs by opening `valentine.html` directly in any modern web browser.

**Purpose:** An interactive Valentine's Day proposal page with playful "Yes/No" button mechanics and celebration animations.

## Repository Structure

```
surprise/
├── README.md          # Minimal project title placeholder
└── valentine.html     # The entire application (HTML + CSS + JS)
```

## Running the Project

No installation or build step is required.

```bash
# Open directly in your default browser (Linux)
xdg-open valentine.html

# Or on macOS
open valentine.html

# Or simply drag valentine.html into any browser window
```

## Architecture

Everything lives in `valentine.html` as a single file with three inline sections:

| Section | Location | Purpose |
|---------|----------|---------|
| HTML | `<body>` | Page structure and layout |
| CSS | `<style>` in `<head>` | Styling, colors, and animations |
| JavaScript | `<script>` at end of `<body>` | All interactivity and DOM logic |

### Key JavaScript Functions

- **`celebrate()`** — Triggered by "Yes" button. Shows an alert, activates the `#confetti` element animation, and spawns 100 `💖💋` emoji spans with the `.heart-rain` CSS class that fall down the screen.
- **`convinceNo()`** — Triggered by "No" button. Increases the "Yes" button scale by `growthFactor += 0.2` on each click and replaces the "No" button text with a random persuasive phrase.
- **`getConvincingWords()`** — Returns a random string from an 11-item array of humorous persuasive phrases.

### State

A single global variable `growthFactor` (initial value `1`) tracks the cumulative scale of the "Yes" button.

### Key DOM Elements

| ID | Role |
|----|------|
| `#yesButton` | "Yes" button — scales up on each "No" click |
| `#noButton` | "No" button — text cycles through convincing phrases |
| `#bottomEmojis` | Container where falling heart/kiss emojis are appended |
| `#confetti` | Full-screen overlay div that animates on "Yes" click |

### CSS Animations

- **`confetti-fall`** — Translates the `#confetti` element from `-100vh` to `100vh` over 5 seconds, then hides via JavaScript `setTimeout`.
- **`falling`** — Infinitely translates `.heart-rain` emoji spans from `translateY(0)` to `translateY(100vh)`.

## Conventions & Style

- **No external dependencies** — Keep the project self-contained. Do not add npm packages, CDN links, or external image/font resources without strong justification.
- **Single file** — All HTML, CSS, and JS belong in `valentine.html` unless there is a compelling reason to split them.
- **Vanilla JS only** — No frameworks (React, Vue, etc.). Use plain DOM APIs.
- **Color palette** — Uses a pink/rose palette: `#fce4ec` (light pink background), `#d81b60` (dark pink headings), `#ff4081` (button), `#f50057` (button hover), `#ffc4e0` (love paragraph background).
- **No linter/formatter config exists** — When editing, follow the existing 4-space indentation and style already present in the file.

## Known Limitations / Notes

- The `#confetti` element references `confetti.png` in its `background-image` CSS property, but **this image does not exist** in the repository. The confetti visual effect relies on the CSS `confetti-fall` animation sliding the div across the screen; the missing image means no actual confetti graphic appears, but the animation still runs.
- Heart rain emojis are appended to `#bottomEmojis` on every "Yes" click without cleanup, so repeated clicks accumulate DOM nodes. If modifying, consider clearing the container before adding new elements.

## Git History

| Commit | Date | Message |
|--------|------|---------|
| `70af5e1` | 2024-02-12 | Add files via upload |
| `d36f4c9` | 2024-02-12 | Initial commit |

**Default branch:** `master`

## Development Workflow

Since there is no build, test, or lint toolchain:

1. Edit `valentine.html` directly.
2. Open/refresh the file in a browser to verify changes.
3. Commit and push:
   ```bash
   git add valentine.html
   git commit -m "Descriptive message about the change"
   git push
   ```

There are no pre-commit hooks, CI pipelines, or automated tests to run.
