# ILRKSY Creative Studio

A dark portfolio study built around how text enters the viewport. The opening words rise into place before the page settles into a grid of studio capabilities.

**Vite · React · TypeScript · Motion**

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal. Compare the headline reveal with the longer scroll-driven text on desktop and mobile.

## Where to make changes

| File | Responsibility |
| :--- | :--- |
| [`src/App.tsx`](src/App.tsx) | Section order and studio copy |
| [`src/components/WordsPullUp.tsx`](src/components/WordsPullUp.tsx) | Word-by-word entrance |
| [`src/components/ScrollRevealText.tsx`](src/components/ScrollRevealText.tsx) | Reading progress |
| [`src/components/FeatureGrid.tsx`](src/components/FeatureGrid.tsx) | Capability grid |

Run `npm run build` to generate the production files in `dist/`.
