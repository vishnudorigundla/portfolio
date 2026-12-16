# Vishnu Dorigundla: 3D portfolio

React + Vite + Three.js. The hero shows three layers (bronze, silver, gold) with data flowing up through them, like a medallion data pipeline. It reacts to your mouse and scroll.

All text is in `src/data.js`. Your photo is `public/photo.jpg`; replace that file to change it. Hackathon wins are hidden until you add entries to the `hackathons` list there.

## Publish without building on your PC (GitHub Actions)

GitHub builds the site for you, so a blocked or missing local build does not matter.

1. On GitHub, create a new empty repository named `portfolio`.
2. Upload the project files (everything except `node_modules` and `dist`):
   - Easy way: on the repo page click "uploading an existing file", drag in the project files and folders (including the hidden `.github` folder), and commit.
   - Or with git:
     ```
     git init
     git add .
     git commit -m "Portfolio"
     git branch -M main
     git remote add origin https://github.com/vishnudorigundla/portfolio.git
     git push -u origin main
     ```
3. In the repo: Settings, Pages, set **Source** to **GitHub Actions**.
4. Open the Actions tab and wait for "Deploy portfolio to GitHub Pages" to turn green (about 2 minutes).
5. Your live link is `https://vishnudorigundla.github.io/portfolio/`.

To update later, edit `src/data.js` on GitHub (pencil icon) or locally, commit, and the site rebuilds by itself.

## Put the link on LinkedIn

- Profile: Contact info, Website, add the link.
- Featured section: Add, Link, paste the link.
- Write a post announcing the portfolio with the link.

## Run locally (optional)

```
npm install
npm run dev
```
