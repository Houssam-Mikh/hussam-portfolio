# Houssam Mikh’s portfolio

A bilingual React website built with Node.js. Visitors read case studies, switch languages and download the corresponding CV. Each page has its own HTML file, which makes the whole site deployable as one folder.

## Run it locally

Use Node.js 20.19+ (20.x) or 22.12+. From the project directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Saving a React component or translation reloads the page. Stop the server with Ctrl+C.

To review a release, run `npm run build` and then `npm run preview`. Preview serves the finished files from `dist/`.

## Follow one project card through the code

1. Open `src/content.mjs` and find the English story with the slug `cloud-self-service`. Its title, summary and diagram labels are plain data. The French entry uses the same slug so both pages can link to their translation.
2. Open `src/Home.jsx`. The homepage loops over the selected language’s stories with `map`, creating one `ProjectCard` for each. The story and language are **props**, the inputs the parent passes to a child component. Each story’s stable slug is its React list key.
3. In `src/components/ProjectCard.jsx`, find `<h3>{story.title}</h3>`. JSX describes the heading, and the braces insert the title from the story. The card also renders `Workflow`, which the case-study page reuses. Changing the workflow in one place updates both views.
4. In `src/renderPage.jsx`, React DOM’s `renderToStaticMarkup` turns the layout and page components into HTML. `build.mjs` uses Node to write the result to `dist/en/index.html` and the other routes. Vite first compiles the JSX renderer into `.vite-build/site.mjs`. Node runs this intermediate file during the build. Only `dist/` goes to the host. Development and production share the route table in `src/site.mjs`.
5. When a reader clicks the card, their browser follows its link to `/en/cloud-self-service/`. The host serves that route’s generated HTML. The same approach handles language switching and PDF downloads.

**Try an edit.** With `npm run dev` running, change the English cloud story’s title, save, and look at both the English homepage card and the English case-study heading. Both use the same data. The French translation has its own title. Restore the wording and rebuild when you finish.

## Engineering choices

The portfolio’s content is known at build time. Rendering React during the build keeps navigation usable with JavaScript disabled and lets a static host serve every page. A content change requires a rebuild and a new deployment. A future interactive feature such as a live project filter would also need JavaScript shipped to the browser.

Keep translations in `src/content.mjs`, visual styles in `assets/site.css`, and the downloadable PDFs in `assets/cv/`. Edit source files and regenerate `dist/` to keep changes reproducible.

## Deploy

Publish the contents of **`dist/`** at the root of a static host. With Netlify Drop, upload that folder. For Git-based hosting, install dependencies from the lockfile, run `npm run build`, and set the publish directory to `dist`. Configure the host to serve `404.html` for unknown paths.

Set `SITE_ORIGIN` to your real HTTPS origin before building to include a sitemap and absolute canonical, alternate-language and social-image URLs. For local work it can stay unset.

### GitHub Pages

In the repository’s **Settings → Pages → Build and deployment**, select **GitHub Actions**. The workflow in `.github/workflows/pages.yml` builds and tests the portfolio on each push to `main`, then publishes `dist/`. You can also start it from the Actions tab with **Run workflow**.

The workflow gets `SITE_ORIGIN` and `SITE_BASE_PATH` from GitHub. For this repository the base path is `/hussam-portfolio`, so a CV link points inside the deployed project. For the local preview or a root-hosted deployment, leave the base path unset.

## Verify a release

Run `npm test` to build and check the generated site. The tests follow both locales through their homepage, case links, language switch and bundled CV. Before publishing, also review the layout on a narrow screen and open each CV in a browser.

## Run with Docker

With Docker running in Linux container mode, open a terminal in this repository:

```sh
docker build -t houssam-portfolio .
docker run --rm --name houssam-portfolio -p 127.0.0.1:8080:8080 houssam-portfolio
```

Visit **http://localhost:8080/**. Switch to French and try its CV download. A missing path should return HTTP 404 with the bilingual recovery page. Press Ctrl+C to stop the container. After changing the site, rebuild the image and start a new container.

The Dockerfile has two stages. Node installs the locked dependencies and runs `npm test`, which builds and verifies the site. The second stage copies the finished `dist/` into an unprivileged Nginx image. Nginx serves the pages and PDFs on port 8080. You only need Docker on the host for this workflow.

This container serves the site at the domain root. When building for a real domain, pass `--build-arg SITE_ORIGIN=https://your-domain.example` to include its canonical URLs and sitemap. GitHub Pages continues to deploy static files using the existing workflow.
