# ex03 — Design Tokens + Components Demo

This sample project demonstrates pipeline from Figma tokens -> design-tokens.json -> tokens.css -> ThemeProvider and components using styled-components and CSS Modules.

## How to use
1. Install dependencies: `npm install`
2. Start dev server: `npm start`
3. (Optional) Regenerate tokens.css: `node tools/tokens-to-css.js src/design-tokens.json > src/styles/tokens.css`

Files of interest:
- src/design-tokens.json
- tools/tokens-to-css.js
- src/styles/tokens.css (generated)
- src/styles/global.css
- src/components/* (Button, ButtonModule, TextInput, Card)
