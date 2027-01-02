# Yuuko Games Webpage

This is the source code for the website of our game studio, [www.yuukogames.com](https://www.yuukogames.com). It shows our games (each one with its own page and presskit), our assets, the team and how to contact us.

The site is built with [Astro](https://astro.build) as fully static pages, with SCSS styles and a few small client scripts (home video, typed text, game trailers and the gallery lightbox).

## Requirements

- [Node.js](https://nodejs.org) 24 (see `.nvmrc`)
- [Bun](https://bun.sh)

## Commands

| Command | Description |
|---|---|
| `bun install` | Install dependencies |
| `bun run dev` | Start the dev server at http://localhost:4321 |
| `bun run build` | Type-check with `astro check` and build the static site into `dist/` |
| `bun run preview` | Serve `dist/` at http://localhost:4321 to test the production build |
| `bun run format` | Format the repo with Prettier |
| `bun run format:check` | Report files that Prettier would change, without writing them |
| `bun run lint` | Lint TypeScript and Astro files with ESLint |
| `bun run test` | Run the Vitest unit tests (`src/**/*.test.ts`) once |

## Project structure

| Path | Contents |
|---|---|
| `src/pages/` | One page per route: `/`, `/games`, `/games/<id>`, `/games/<id>/presskit`, `/assets`, `/about-us`, `/contact` and the 404 |
| `src/layouts/` | HTML head, header and footer shared by every page |
| `src/components/` | Reusable components (game card, gallery, images, links) |
| `src/content/games/` | One YAML file per game, loaded as a content collection (schema in `src/content.config.ts`) |
| `src/data/` | Site metadata, home texts, team, assets, socials and redirects, as plain TypeScript |
| `src/assets/` | Game, team and asset images, resized and optimized at build time, and the SVG icons |
| `src/scripts/` | Client scripts |
| `src/lib/` | Image sizes, dates, text and game helpers |
| `public/` | Files served as they are: logo, social icons, videos, favicon and `robots.txt` |

## Adding a game

1. Add the `.webp` cover (21:9), logo, background and screenshots under `src/assets/games/<id>/`, and the trailer, if there is one, under `public/assets/videos/` (H.264, because HEVC does not play in every browser).
2. Add `src/content/games/<id>.yaml` (the file name is the URL id) with image paths relative to it (`../../assets/games/<id>/...`). `order` sets the position in the list, and the first game is the featured one on the home page.
3. Optional: files for the press to download. Put the images, `.png` or `.jpg`, under `src/assets/games/<id>/press/` with clear names (`<id>-logo.png`), the videos under `public/assets/videos/`, and list them in `press`. The press kit then shows them with their size and a download link instead of the page's images. `price`, `duration` and `languages` are optional too and only appear there.
4. If a game changes its id, add the old one to `src/data/redirects.ts` so that old links still work.

Whether a game is shown as "Released" or "Coming soon" is decided when the site is built, so deploy again on release day.

## Deployment

GitHub Pages publishes the site from GitHub Actions (Settings > Pages > Source: GitHub Actions), with the custom domain `www.yuukogames.com` set in those settings.

Every push to `main` deploys the site: the [Deploy workflow](.github/workflows/deploy.yml) checks the code, builds it, uploads `dist/` and publishes it with [`actions/deploy-pages`](https://github.com/actions/deploy-pages), which waits until the site is live. If a check fails, nothing is published and the site stays as it was. Pull requests run the same checks without publishing.

To deploy again without changes, use GitHub > Actions > Deploy > Run workflow. The `github-pages` environment only accepts deployments from `main`.

### Rollback

Revert the change on `main` (GitHub > the pull request > Revert). That push deploys the previous version.

The last Angular build, from before the migration to Astro, is kept in the `angular-site` tag. To serve it again:

1. Push it to a branch: `git push origin angular-site:refs/heads/gh-pages`
2. In Settings > Environments > `github-pages`, add `gh-pages` to the allowed branches.
3. In Settings > Pages, set the source to "Deploy from a branch", `gh-pages`, `/ (root)`.

To go back to Astro, set the source to GitHub Actions again, run the Deploy workflow and delete the `gh-pages` branch.

## Contributing

1. Create a branch from `main` (or fork the repository).
2. Make your changes and check them with `bun run format`, `bun run lint`, `bun run test` and `bun run build`.
3. Open a pull request that describes the changes and how to test them.

## License

The Yuuko Games Webpage project is licensed under the [MIT License](LICENSE).
