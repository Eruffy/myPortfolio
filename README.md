# Abdulrahman Hossam Portfolio

Static Astro portfolio with Software Engineer and QA Engineer paths.

## Run locally

Install Node.js 22, then run `npm ci` and `npm run dev`. Use `npm run build` to build the static site and `npm run preview` to check that build.

## Add or update a project

1. Copy a project file in `src/content/projects/` and rename it. The filename becomes the project URL.
2. Edit the fields at the top. Use a smaller `order` to place the project earlier. Add a short `focus.software` or `focus.qa` line for each career path where it belongs. Use `focusOrder.software` or `focusOrder.qa` to change its position on that path.
3. Put your cover and gallery images in `public/media/`. Reference the file names in the project file and write a description for the cover and each gallery image.
4. Write the case study in Markdown after the closing `---`. The links, gallery, metrics and YouTube video ID are optional. Each project uses the shared layout automatically.
5. Run `npm run build` before pushing.

Edit career path descriptions, skill lists, and public links in `src/lib/portfolio.ts`. Edit the homepage bio in `src/pages/index.astro`. Colors and typography are CSS variables at the top of `src/styles/site.css`. Public résumé downloads are in `public/media/`; use the existing filenames when updating them.

## Deploy to GitHub Pages

Push the repository to GitHub. Under Settings → Pages, choose **GitHub Actions** as the source. The deploy workflow runs when you push to `main` and can also be run manually from the Actions tab. The build derives the base URL from the repository name for both user and project sites.

