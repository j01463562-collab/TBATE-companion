# One repository for both apps

This folder holds both builds side by side, so a single GitHub repository works in SillyTavern and in Lumiverse:

- SillyTavern reads `manifest.json`, `index.js`, `style.css` and `images/`.
- Lumiverse reads `spindle.json` and `dist/frontend.js`.
Each app ignores the other's files.

1. Make one **public** GitHub repository named `TBATE-Companion` and upload everything in this folder.
2. In `spindle.json`, replace `YOUR-GITHUB-NAME` in the two links with your GitHub name.
3. SillyTavern: Extensions → Install extension → paste the repository link → Save, then reload.
4. Lumiverse: Extensions → install from GitHub → paste the same link.
