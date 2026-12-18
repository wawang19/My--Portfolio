# Joshua B. Eviota: Portfolio

Single-page portfolio built with plain HTML, CSS and JavaScript.

## Folder structure

```
my-portfolio/
├── index.html
├── css/style.css
├── js/script.js
└── images/
    ├── profile.jpg          <- your formal photo
    └── projects/
        ├── project1.png
        ├── project2.png
        └── project3.png
```

## Where to put your links (search for "★" in index.html)

| What | Where in index.html |
|------|---------------------|
| GitHub (top buttons) | Home section, `btn-icon` link with aria-label="GitHub" |
| LinkedIn (top buttons) | Home section, `btn-icon` link with aria-label="LinkedIn" |
| Project demo + source links | Each `project` card, inside `<div class="links">` |
| Email | Contact section, `href="mailto:"` |
| GitHub / LinkedIn / Facebook | Contact section, `contact-item` links |
| Contact form | `<form action="">`: paste your Formspree URL |

## Images to add

1. `images/profile.jpg`: your photo (used in the navbar and the Home card)
2. `images/projects/project1.png` to `project3.png`: screenshots of your work

## Run locally

Install the **Live Server** extension in VS Code, then right-click `index.html` and choose **Open with Live Server**.

## Deploy

Push the folder to GitHub, then import the repo in Vercel (or Netlify / GitHub Pages).
