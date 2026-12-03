# Collaborative Creation Cove

https://drive.google.com/drive/folders/1QTRTWgXAL-5whl3Nf4eaMTp1aVsdnsCA

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6edcb543-44d3-4799-b785-68df61f9d819).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Vercel deployment

Set `NITRO_PRESET=vercel` in the Vercel project's build environment and use `npm run build`. This generates `.vercel/output`, which should not be committed.

## Portfolio media

The portfolio discovers videos recursively from `src/assets/work/` during Vite development and production builds. Supported formats are MP4, WebM, and browser-compatible MOV. Adding a video and restarting the dev server (or rebuilding) is enough—do not edit a project array or add a cover image.

Gallery cards use the actual video files as muted, looping previews. An IntersectionObserver loads and plays previews only while their cards are visible, and pauses and releases their source when they leave the viewport. Clicking a card stops previews and opens the video in the modal with sound and controls.

The Hero portrait is imported from `src/assets/kenzy.png` in `src/lib/projects.ts` and is not used in the gallery.
