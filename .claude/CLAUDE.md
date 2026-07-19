# text.evangan.com

Vercel app that serves raw text files from the `text/` folder at the slug of their
filename. Request `/example` returns the raw contents of `text/example.md` (or
`.txt`, etc.) as `text/plain`. No build step, no dependencies.

## Structure

- `api/serve.js` — the only serverless function. Takes a `slug` query param,
  resolves it to a file in `text/` (exact filename first, then base-name match
  ignoring extension), and returns the raw contents. Rejects path traversal and
  nested paths; only flat files in `text/` are served.
- `vercel.json` — rewrites: `/` → `slug=index`, and `/:slug` → the function.
- `text/` — content folder. Every file here is live at `/<basename>`.
  - `text/example.md` — sample file.
- `README.md` — usage and deploy instructions.

## To add content

Drop a file into `text/`. It's immediately available at the slug matching its
filename on the next deploy.
