# Liem Family Testimony website

Pieter Liem's family testimony: 21 chapters of how God provided for his family, published in many languages, plus "Hard Questions" essays. Pieter is the owner and decides what goes live.

- Live site: https://pieterliem.github.io/Liem-family-testimony/
- Repo: pieterliem/Liem-family-testimony, branch `main`
- Full history of the work so far: `_handoff/HISTORY.md`
- Unpublished essay drafts 6 to 8: `_handoff/hard-questions-drafts-6-8.md`

## How the site is built and deployed

- Plain static HTML, CSS and JS. No build step, no framework.
- GitHub Pages builds from `main` (classic Pages build, which runs Jekyll). **Pushing to `main` puts it live within a minute or two.** Check the live page after every push.
- Jekyll ignores folders that start with `_` (so `_handoff/` is never published). `_config.yml` excludes `CLAUDE.md` so it isn't published either. Keep it that way.
- Treat the repo as public: never commit private details (money, health, family conflicts, private addresses or phone numbers).

## Files

- `index.html`: home page (language picker with bilingual labels, journey overview, Hard Questions cards, page views).
- `{lang}.html`: one long page per language with all 21 chapters. Languages now: en, ar, de, es, fa, fr, hi, id, ja, kk, km, ko, ml, nl, pt, ru, th, ur, vi, yue (Cantonese), zh (Mandarin, Simplified).
- Chapter anchors are `id="chN"` on most pages; a few older pages use `id="cN"`. The reader script normalises both.
- `testimony-epub.js`: top bar, language menu, EPUB, and read-aloud (speechSynthesis).
- `testimony-reader.js`: phone Menu, continue-where-you-left-off (localStorage `journey-reading:{page}`), share-your-story email box at the end of each page (`WRITE_BACK_EMAIL`; the script skips it on de, zh, hi, ja, fa and pt). km loads only `testimony-km.js`.
- `testimony-views.js`: page view counts. `testimony-extras.css`: journey map, chapter summaries, reading times.
- `testimony-{de,fa,hi,ja,km,pt}.{js,css}`: per-language extras added in Pieter's own sessions (Dec 20-22).
- `hard-questions-*.html`: the five published essays. Each is linked from a card on `index.html` and listed in `sitemap.xml`.
- `img/`: illustrations (`*_APPROVED.jpg` and others). `img/share/chNN.jpg` (two digits): 1200x630 share pictures. `share/{lang}/chN.html`: per-chapter share pages with link previews (15 languages so far; not yet for de, fa, hi, ja, km, pt).
- `pdf/Liem-Family-Testimony-{lang}.pdf`: built by `tools/build-pdfs.py` (needs weasyprint and Noto fonts; it skips `.journey-ui` so map and summaries don't land in the PDF).
- `epub/`, `media/` (Filled Network video segments), `sitemap.xml` (hreflang for every language).
- Script tags use a cache-busting `?v=` value. Bump it on every page that loads a script you change.

## Pieter's rules (his words or decisions)

- Show Pieter new content and ask before it goes live. Small fixes he asked for can go straight to `main`.
- **Never regenerate or redraw an approved illustration.** Only resize or convert. Swaps happen only with a picture he sends; replace in place with the same file name so captions stay.
- Picture format: JPEG quality 90, 4:4:4 chroma, progressive, same pixel size. Real photos (like the wedding photo) carry no "AI-assisted illustration" label; AI pictures do.
- Keep the Listen, PDF and EPUB buttons visible under the title on every language page, not only inside the Menu.
- Read-aloud must never read a page with another language's voice. With no matching voice it shows a note instead.
- Essays: written in Pieter's first person, Canadian spelling. Bible quotes from the World English Bible, British Edition (public domain), checked against ebible.org, with a note at the foot. Testimony details only from `en.html`, with links to `en.html#chN`.
- New illustrations or caption changes go into every language page with a translated caption.
- After adding pictures, rebuild the PDFs only if Pieter wants it.

## Where things stand (2026-12-22)

See `_handoff/HISTORY.md`, section "Open items", for the full list. In short:

1. Hard Questions essays 6 to 8 wait on Pieter's review (two questions in the drafts file). Publish them the same way as 1 to 5 only after his yes. Translations of the essays: not started; ask him first.
2. Branch `arabic-edition-draft` (13 commits from Dec 7, not merged). `ar.html` on `main` already has a full Arabic edition. Ask Pieter before merging or deleting it.
3. Smaller things waiting on Pieter: whether to take down the old surge.sh copy; a larger copy of the wedding photo; whether the newer language pages (especially km, which loads only its own script) should get the shared reader, read-aloud and share-box features.
