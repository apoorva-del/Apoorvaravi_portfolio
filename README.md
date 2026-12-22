# Sri Apoorvanayaki — React Portfolio

A responsive VFX and 3D developer portfolio built with React and Vite.

## Run locally

Install Node.js 18 or newer, then open a terminal in this folder.

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Build for hosting

```sh
npm run build
npm run preview
```

Upload the contents of `dist` to a static web host. The build uses relative asset paths.

## Edit the portfolio

- Profile and page text live in `src/App.jsx` and `src/components/Hero.jsx`.
- Project and skill details live in `src/data.js`.
- Images are in `public/assets`. Replace `portrait.png` to change the portrait.
- Layout, colors and responsive styles live in `src/styles.css`.

The included project artwork is illustrative concept work. Replace it with personal renders and update the descriptions before presenting it as your own project work.

The page disables copy, cut and paste events as in the original portfolio. Browser clipboard controls cannot prevent access to publicly delivered content.
