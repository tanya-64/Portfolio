# Beyond the Interface — Tanya Shree S

Personal portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**. Designed for zero-dependency static deployment on **GitHub Pages**.

## Project Structure

```text
portfolio/
├── index.html                  # Semantic single-page structure (8 narrative sections + Lab)
├── styles.css                  # Editorial dark/light design system, responsive layouts, Build Loop & print/motion rules
├── app.js                      # Navigation, scroll observers, Build Loop, Token Tuner, Agent Simulator & asset mapping
├── README.md                   # Documentation and deployment guide
└── assets/
    ├── images/
    │   ├── portrait/           # Place personal portrait here (tanya-portrait.jpg)
    │   ├── projects/           # Place project screenshots here (guild-preview.png, oncopulse-preview.png, catchup-preview.png)
    │   └── backgrounds/        # Optional background textures or plates
    ├── icons/                  # Optional custom SVG icons
    ├── diagrams/               # Optional exported architecture diagrams
    └── resume/                 # Place resume PDF here (Tanya_Shree_S_Resume.pdf)
```

## Local Preview

Since this is a pure static site with relative paths, you can open `index.html` directly in a browser or serve it with any static file server (for example, VS Code Live Server or `python -m http.server 8000`).

## Updating Assets & Project Links

1. **Personal Portrait:** Add `tanya-portrait.jpg` inside `assets/images/portrait/`.
2. **Project Screenshots:** Add `guild-preview.png`, `oncopulse-preview.png`, and `catchup-preview.png` inside `assets/images/projects/`.
3. **Resume PDF:** Add `Tanya_Shree_S_Resume.pdf` inside `assets/resume/` and set `resumeReady: true` in `ASSET_MAP` inside `app.js`.
4. **Repository Links:** Update `githubGuild`, `githubOncoPulse`, and `githubCatchUp` in `ASSET_MAP` inside `app.js` with your final GitHub URLs.

## Publishing on GitHub Pages

1. Push the repository to GitHub (`main` branch).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://tan-0604.github.io/<repository-name>/`.
