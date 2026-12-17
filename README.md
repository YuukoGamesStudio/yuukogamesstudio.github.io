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
| `bun run deploy` | Build and publish the site by hand; normally a push to `main` does it (see [Deployment](#deployment)) |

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
| `public/` | Files served as they are: logo, social icons, videos, favicon, `robots.txt` and `CNAME` |

## Adding a game

1. Add the `.webp` cover (21:9), logo, background and screenshots under `src/assets/games/<id>/`, and the trailer, if there is one, under `public/assets/videos/` (H.264, because HEVC does not play in every browser).
2. Add `src/content/games/<id>.yaml` (the file name is the URL id) with image paths relative to it (`../../assets/games/<id>/...`). `order` sets the position in the list, and the first game is the featured one on the home page.
3. If a game changes its id, add the old one to `src/data/redirects.ts` so that old links still work.

Whether a game is shown as "Released" or "Coming soon" is decided when the site is built, so deploy again on release day.

## Deployment

GitHub Pages serves the `gh-pages` branch with the custom domain `www.yuukogames.com`.

Every push to `main` deploys the site: the [Deploy workflow](.github/workflows/deploy.yml) checks the code, builds it, publishes `dist/` to `gh-pages` and waits until the site is live. If a check fails, nothing is published and the site stays as it was. Pull requests run the same checks without publishing.

To deploy again without changes, use GitHub > Actions > Deploy > Run workflow. To deploy from your computer, run `bun install && bun run deploy` from an up-to-date `main`.

`dist/` is published with the [`gh-pages`](https://github.com/tschaub/gh-pages) package. Dotfiles are included, so `CNAME` (custom domain) and `.nojekyll` (needed for the `_astro/` folder) reach the branch. Each deploy adds a commit, so earlier builds stay in the branch history.

### Rollback

Revert the change on `main` (GitHub > the pull request > Revert). That push deploys the previous version.

To go back to the last Angular build, from before the migration to Astro:

> [!WARNING]
> This force-pushes and overwrites the `gh-pages` branch. The next push to `main` publishes Astro again.

```sh
git push origin eaaafa19c0ac3ecb47e5eddd495824b9aac922b4:gh-pages --force
```

## Contributing

1. Create a branch from `main` (or fork the repository).
2. Make your changes and check them with `bun run format`, `bun run lint`, `bun run test` and `bun run build`.
3. Open a pull request that describes the changes and how to test them.

## License

The Yuuko Games Webpage project is licensed under the [MIT License](LICENSE).
