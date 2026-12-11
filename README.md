# Bhaskar Raj · Portfolio

Personal portfolio site: experience, impact numbers, project case studies, skills and contact links.
Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Project structure

```
portfolio/
├── index.html            # Page layout only (no content)
├── data/
│   └── profile.js        # ALL content: text, numbers, links. Edit this file.
└── assets/
    ├── css/styles.css    # Look and feel
    └── js/main.js        # Renders the page from data/profile.js
```

## Updating content

Everything on the site comes from **`data/profile.js`**. You never need to touch the other files to change content.

| To do this | Edit this in `data/profile.js` |
|---|---|
| Change name, role or summary line | `name`, `role`, `tagline` |
| Update a number in "Impact at a glance" | `stats` |
| Add a new job | Copy a block in `experience` and put the new one first |
| Add a new project | Copy a block in `projects` and edit it |
| Add a review or testimonial | Add `{ quote, name, role }` to `reviews` (the section appears automatically) |
| Add a resume button | Paste a public PDF link into `links.resume` |
| Hide a section | Make its list empty, e.g. `reviews: []` |

Keep the quotes around text and the commas between items.

## Run locally

Open `index.html` in any browser. That's it.

## Publish with GitHub Pages

1. Push this folder to a GitHub repository (e.g. `portfolio`).
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/portfolio/`.

Every later push to `main` updates the live site automatically.
