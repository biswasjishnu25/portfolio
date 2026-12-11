# Jishnu: The Series

My portfolio, laid out like a streaming catalogue: an opening sequence, a "Who's watching?" screen, a highlight reel, my career as five seasons on a 3D globe, and every project as an "Original" with its own detail screen. Every Original except Night Lights carries a "Real data" panel: results calculated in the browser from public, published data of the same kind as the (confidential) client work. They cover LEVIR-CD change-detection benchmarks, InsPLAD powerline defects (with a generated defect report), published annotation timings (a pre-labeling calculator), BharatNet programme figures (with a linear-vs-ring fibre cut simulation), Guwahati land-cover change 1995–2025 and Majuli island erosion 1917–2016.

It is a personal portfolio styled as a streaming catalogue. It is not affiliated with any streaming service.

Built with React 19, TypeScript and Vite 6. The globe uses d3-geo with the Natural Earth coastline from `world-atlas`. There is no other runtime dependency: animations are plain CSS.

## Run it on your computer

You need Node.js 18 or newer (check with `node -v`).

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

The first `npm install` creates `package-lock.json`. Commit it with the rest of the project.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built `dist/` locally so you can check it |
| `npm run typecheck` | Runs the TypeScript checker |

## Images

Every project poster and detail screen shows a real image, set in `src/data/photos.ts`:

- NASA Earth Observatory satellite images (public domain): the Brahmaputra before and after the 2012 floods (a before/after slider on Change Detection), the braided Brahmaputra across Assam (Land Cover) and India at night from VIIRS (Night Lights).
- Wikimedia Commons photos (glass insulators, a drone photo of a transmission tower, a transmission tower, NOFN fibre trenching in India, and an ISS photograph of the Brahmaputra and Majuli). The page reads each photo's author and licence live from the Commons API and prints it under the image.

No detections or labels are drawn on any image. If an image ever fails to load, the drawn poster art is shown instead. To swap an image, change its entry in `photos.ts` (a NASA image URL, or a Commons file name without `File:`).

## Edit the content

Everything you would want to change lives in **`src/data/portfolio.ts`**:

| To change | Edit |
| --- | --- |
| Name, contact links, intro text | `person` |
| Highlight reel numbers | `highlights` |
| Career (seasons and episodes, with city coordinates for the globe) | `seasons` |
| Projects | `originals` (each has a `story`, `impact`, `stack`, and an optional `realData` panel) |
| Real datasets behind those panels, with their sources | `src/data/realData.ts` |
| Skills | `skillGenres` |
| "Who's watching?" profiles and the order each one sees | `profiles` |

Files in `public/`:

- `portrait.webp` is the cut-out photo used in the intro, hero and About panel. Replace it with another transparent image of the same name.
- `resume.pdf` is opened by the "Open resume" buttons. Replace it to update the resume.
- `favicon.svg` is the browser tab icon.

## Put it online

### GitHub Pages

1. Create a new repository on GitHub and push this folder to its `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes the site on every push to `main`. The address appears in the workflow run and under Settings → Pages, normally `https://<your-username>.github.io/<repository-name>/`.

If you name the repository `<your-username>.github.io`, the site is served at `https://<your-username>.github.io/`.

### Vercel

1. Push the folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.

`vite.config.ts` uses `base: './'`, so the same build works on both hosts without changes.

## Project layout

```
public/              photo, resume, favicon
src/data/portfolio.ts  all site content
src/data/realData.ts   published datasets for the real-data panels
src/components/      Intro, ProfileSelect, Navbar, Hero, Reel, NowStreaming,
                     Seasons + Globe, Originals + PosterArt, ProjectModal,
                     RealData, RealDataMore, Skills, Contact, Modal, AboutModal
src/hooks/           reduced-motion, pointer and localStorage hooks
src/lib/util.ts      date ranges, seeded random, contour drawing
src/styles.css       all styles
```

## Accessibility

- Every animation turns off when the visitor's system asks for reduced motion.
- The intro can be skipped with Escape or Enter, or with the "Skip intro" button.
- Dialogs keep keyboard focus inside them and close with Escape.
- Season tabs and project rows work with the arrow keys.
- Hover effects apply only on devices with a precise pointer.
