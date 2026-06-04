# Silk — project structure

```
Silk.html                  ← the main page (only loads CSS/JS)
assets/
├── images/                ← all background + product images (SVG placeholders)
│   ├── hero-background.svg
│   ├── story-interior.svg
│   ├── shop-beans.svg
│   ├── shop-merch.svg
│   ├── shop-tote.svg
│   ├── shop-mug.svg
│   └── shop-giftcard.svg
├── styles/                ← one CSS file per section, numbered
│   ├── 01-tokens.css      ← COLORS, FONTS, SPACING (edit here for global changes)
│   ├── 02-nav.css
│   ├── 03-hero.css
│   ├── 04-ticker.css
│   ├── 05-story.css
│   ├── 06-shop.css
│   ├── 07-featured.css
│   ├── 08-footer.css
│   └── 09-tweaks.css
└── js/
    ├── data.js            ← PRODUCT CATALOG · add/remove items here
    └── components.jsx     ← all React components
```

## Common edits

| What you want to change       | File to open                              |
| ----------------------------- | ----------------------------------------- |
| Colors (cobalt, bone, cream)  | `assets/styles/01-tokens.css`             |
| Add/remove/edit products      | `assets/js/data.js`                       |
| Product images                | Drop new file in `assets/images/` and point to it in `data.js` |
| Hero text                     | `assets/js/components.jsx` → `Hero()`     |
| Story copy                    | `assets/js/components.jsx` → `Story()`    |
| Footer links & address        | `assets/js/components.jsx` → `Footer()`   |
| Layout of any section         | the matching CSS file in `assets/styles/` |

## Running locally

Open `Silk.html` with VS Code's **Live Server** extension.
