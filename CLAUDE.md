# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm run dev       # local dev server at http://localhost:3000
pnpm next build    # static export to ./out (used by CI)
```

No lint or test scripts are configured.

## Deployment

- Push to `develop` for preview deploys; push to `main` for production.
- Squash all commits before merging into `main`.
- GitHub Actions (`.github/workflows/nextjs.yaml`) builds via `pnpm next build` and deploys to GitHub Pages from `./out`.
- The site is exported as fully static (`output: 'export'` in `next.config.js`), so no server-side features work.

## Architecture

Next.js App Router site with Tailwind CSS v4 and MDX content. There is no database or CMS — all content lives as `.mdx` files on disk.

### Content model

Two categories of posts, both stored as MDX with YAML frontmatter:

| Category | Directory | Frontmatter |
|---|---|---|
| Written posts | `app/blog/posts/` | `title`, `publishedAt`, `summary` |
| External posts | `app/blog/external-posts/` | same + `url` (external link) |

`app/blog/utils.ts` reads both directories at build time (`getBlogPosts()` / `getExternalPosts()`). The slug is derived from the filename.

### Routing

- `/` — home/about page with desktop sidebar navigation and responsive mobile menu
- `/blog/` — date-sorted posts not categorized as Kubernetes
- `/kubernetes/` — date-sorted Kubernetes articles and talks (`category: kubernetes` in frontmatter)
- `/blog/[slug]` — renders a written post via `CustomMDX`; external posts are never routed here (they link out directly from the list)
- `/books/` — consolidated reading journal, newest year first, with a sticky year navigation
- `/books/[year]` — legacy static route redirecting to `/books#YYYY`
- `/rss/route.ts` — RSS feed
- `app/sitemap.ts` — written posts, blog/category indexes, and the consolidated reading journal are included in the sitemap; `baseUrl` is `https://nibir.me`

### Key component behaviour

`app/components/posts.tsx` merges both post lists, filters by category, sorts by `publishedAt` descending, and renders each entry differently: external posts (those with a `url` field) open in a new tab with an arrow icon; written posts link to `/blog/[slug]`.

### Adding content

- **New written post**: add `app/blog/posts/<slug>.mdx` with frontmatter `title`, `publishedAt` (YYYY-MM-DD), `summary`.
- **New external post**: add `app/blog/external-posts/<slug>.mdx` with the same frontmatter plus `url`.
- **Kubernetes post or talk**: add `category: kubernetes` to the frontmatter of a written or external post to list it on `/kubernetes/` rather than `/blog/`.

### Reading journal

- One MDX file per year: `app/books/notes/YYYY.mdx` (no frontmatter).
- Each book is a level-two heading (`## Book Title`), optionally followed by the author and one or two paragraphs of personal reflections. Longer entries are welcome.
- Replace the placeholder when adding the first book. Preserve existing notes when adding a new book.
- New four-digit year filenames are discovered automatically by the consolidated journal, section navigation, and legacy static route generation.
- Reading notes are website-only, separate from the blog feed and external posts; do not add Substack links by default.
