# DualLeaf

DualLeaf is a bilingual reading website for Grades 8–12 students featuring public domain English short stories paired with Simplified Chinese (`简体中文`) translations. It uses a warm cream and white visual design, book-style serif typography, whole-page language switching, live search filtering, and a clean reader view—with no chat panel.

## Features

- **Public Domain Stories (Grades 8–12):** Curated short stories out of copyright and free to share.
- **Whole-Page Bilingual Switching:** Toggle between English and Simplified Chinese (`简体中文`) across UI labels, search text, story cards, and the reader view.
- **Live Search:** Filter stories in real time by title, author, summary, or body text in the active language.
- **Clean Story Reader View:** Click any story card to open a distraction-free reading view with a button to return to the story list.
- **Warm & White Theme:** Built with a soft cream background (`#fdfbf7`), white cards (`#ffffff`), warm terracotta accents (`#d97736`), and serif typography.
- **Two-File Setup:** All story data lives in `stories.js`, loaded by `index.html` with plain HTML, CSS, and JavaScript.

## Repository Structure

```text
dualleaf/
├── index.html   # Layout, styling, language toggle, search logic, and reader view
├── stories.js   # Bilingual story entries (DUALLEAF_STORIES array)
└── README.md    # Project documentation
