# text.evangan.com

Serves raw text files from the `text/` folder at the slug of their filename.

Drop a file into `text/` and it's live:

- `text/example.md` → `https://text.evangan.com/example`
- `text/notes.txt` → `https://text.evangan.com/notes`
- Request the full name too if you like: `/example.md`

Everything is returned as raw `text/plain` — curl it and you get the file contents verbatim.

## Deploy

```bash
vercel        # preview
vercel --prod # production
```

No build step, no dependencies. `vercel.json` rewrites every path to the
serverless function in `api/serve.js`, which looks up the matching file.

## Notes

- Only flat files directly inside `text/` are served (no subfolders).
- `/` serves `text/index.*` if present.
