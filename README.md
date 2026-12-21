<div align="center">
<a name="readme-top"></a>

![ILRKSY Creative Studio](./cover.png)

<img src="./logo.svg" width="60" height="60" alt="">

# ILRKSY Creative Studio

A dark portfolio study built around how text enters the viewport. The opening words rise into place before the page settles into a grid of studio capabilities.

[Quick start](#quick-start)  ·  [Walkthrough](#walkthrough)  ·  [Source guide](#source-guide)  ·  [Production build](#production-build)

[Visit website](https://ilrksy-creativestudio-landingpage.vercel.app) · [Portfolio](https://ilrksy.com/)

<kbd>Vite</kbd> <kbd>React</kbd> <kbd>TypeScript</kbd> <kbd>Motion</kbd>

</div>

<!-- tour -->
## Preview

[![ILRKSY Creative Studio](./tour.png)](./sample.mp4)

[Watch the sample video](./sample.mp4) · [Open the full preview](./tour.png)

Local preview with external requests blocked. Remote media and account data may be absent.

### How to use this project

1. Open the studio page and allow the opening typography to settle.
2. Scroll into the longer text sequence and follow the letter transitions.
3. Compare the same passage at phone width and return to the top.

<!-- /tour -->

---

## Quick start

Use Node.js 22 and npm from the repository root.

```sh
npm install
npm run dev
```

Open the URL printed in the terminal.

## Walkthrough

Compare the headline reveal with the longer scroll-driven text on desktop and mobile.

## Source guide

| File | Responsibility |
| :--- | :--- |
| [`src/App.tsx`](src/App.tsx) | Section order and studio copy |
| [`src/components/WordsPullUp.tsx`](src/components/WordsPullUp.tsx) | Word-by-word entrance |
| [`src/components/ScrollRevealText.tsx`](src/components/ScrollRevealText.tsx) | Reading progress |
| [`src/components/FeatureGrid.tsx`](src/components/FeatureGrid.tsx) | Capability grid |

## Production build

Run `npm run build` to generate the production files in `dist/`.

<p align="right"><a href="#readme-top">↑ Back to top</a></p>
