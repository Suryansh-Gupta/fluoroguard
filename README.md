# FluoroGuard website

A static site with no build step: `index.html`, `styles.css`, `app.js`, and `data/progress.js`.

## Update the Progress section
Edit `data/progress.js`. Add new items to the top of `timeline`, move finished items out of `next`, and change a competition's `status` when you submit. Only log things that actually happened.

## Deploy to Vercel (first time)
Option A, using GitHub (best for a team): push this folder to a GitHub repo, then go to vercel.com → Add New → Project → import the repo. Framework preset: **Other**. Leave the build command empty. Every push after that redeploys automatically.

Option B, from your terminal:
```
cd fluoroguard-site
npx vercel        # log in in the browser when asked, accept the defaults
npx vercel --prod # publish to the production URL
```

## Preview locally
```
npx serve .
```
