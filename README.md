# Plotlines

Plotlines is a browser-based workspace for planning, writing, and reading stories. Keep your character profiles, story notes, chapter outlines, and scene drafts together as you develop your manuscript.

## Features

| Page | What you can do |
| --- | --- |
| **Overview** | Set your story’s premise, setting, and genres. Use the counters to jump to characters, connections, chapters, or scenes. |
| **Characters** | Create profiles with portraits, roles, traits, and notes. Use the random name generator for inspiration. |
| **Connections** | Describe how characters are connected and explore those links on an interactive map. View the entire cast or focus on one character. |
| **Concepts** | Collect ideas in a rich-text editor with formatting, text colors, font sizes, lists, and a special-character picker. |
| **Storyboard** | Outline chapters and scene beats, assign characters to scenes, track progress, and drag to reorder chapters and scenes. |
| **Writing** | Choose a chapter and scene to draft. Each scene saves independently, and you can edit its title, beats, cast, and status alongside the draft. |
| **Reading** | Read drafts in story order under numbered, collapsible chapter and scene headings. Highlight passages or bookmark individual lines. |

Plotlines also includes light and dark modes and a collapsible navigation toolbar.

## Saving and exporting

Story data saves locally in your browser. Use **Export → Plotlines Backup (.plot)** to save a copy you can restore with **Import**. Use **Export → OpenDocument Manuscript (.odt)** to download scene drafts with chapter and scene titles and rich-text formatting.

If you change browsers or move to a different site address, export a `.plot` backup first and import it at the new location.

## Project files

| File | Contents |
| --- | --- |
| `index.html` | Page layout, navigation, and dialogs |
| `styles.css` | Responsive layout, themes, and animations |
| `app.js` | Story data, views, editors, and import and export logic |
| `favicon.svg` | Plotlines notebook icon |

## Self-hosting

Plotlines is a static web app. It runs without a backend, database, or build step.

1. Upload all five files listed above to the root of your GitHub repository.
2. In your repository, select **Settings → Pages → Deploy from a branch**. Choose **main** and **/(root)**, then save.
3. Open the published URL. To migrate an existing story, import your `.plot` backup from within Plotlines.

Keep personal story backups out of the published repository.

© 2026 Matthew Wahila
