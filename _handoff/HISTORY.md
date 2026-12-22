# History of the Liem Family Testimony website work

Moved from the Claude Duet channel "testimony-website" to Claude Code on 2026-12-22. Dates are 2026. Commits are on `main` unless noted.

## Before Claude Duet
- The original site was on surge.sh (liem-family-testimony.surge.sh), with an older, shorter text in 7 languages. It is still online; taking it down is Pieter's call.
- Pieter built the GitHub Pages version with other AI tools (ChatGPT, Codex), up to 73c7f7a (Filled Network video testimony player, Dec 11).

## Dec 11: review and first fixes
- Review of the whole site (14 languages then). Main findings: very heavy PNG pictures, two sticky bars on phones, uneven old language strip, 10 pictures still loaded from surge.sh, no ready-made PDFs, no favicon, broken "Back to contents" links.
- 7c1ff39: 27 PNGs to JPEG q90 4:4:4 (73 MB to 17 MB, no visible change), old language strip removed, favicon, contents links fixed. Originals stay in git history before this commit.
- 80cf03c: the 10 surge.sh pictures copied unchanged into `img/` so no page loads from surge.sh.
- 3d5a319: centered the id, ml, nl, ru, yue pages on wide screens.
- 46225cf, 27f6c3a, 4245d51: one compact top bar with a phone Menu; continue-where-you-left-off.
- a568739: read-aloud prefers natural voices, gentler pace, remembers voice/speed per language. (Recorded AI voices were offered as a later paid option; not done.)
- fdfb871: phone top bar reaches both edges.
- 1d21d75, 169cdf6: downloadable illustrated PDF per language.
- ee09ea6: Listen, PDF and EPUB buttons put back under the title (Pieter couldn't find them in the Menu).
- 074a739, 2c0c04f, 4aa4b66, e53b66a: journey map, chapter summaries with reading time, per-chapter share pictures and share pages with link previews, in every language.
- Illustration prompts doc for chapters 2, 10, 11, 12, 13, 15. Pieter made the pictures in ChatGPT; all 10 placed in every language with translated captions: 6d5dda8, 3d7c37d, a4c404d, b7277dd, 3a2c7ac, 1a36406, 295f869. PDFs rebuilt (41370c3).

## Dec 12-14: picture swaps and Mandarin
- 5202818: chapter 15 Brad's ear picture swapped (his new one).
- 55fcd00 (ch4 wholesaler, caption kept "Turned down by the currency wholesaler"), e6a09ab (ch6 widow's oil), 34a5b34 (ch12 red envelope/ramen shop, ch20 Aachen coin exchange, ch3 Macau, plus the real wedding photo after the ch3 proposal), acaf384 (caption "Our wedding day, March 31, 2007" in every language). The wedding photo is only 414 px wide; a larger copy would let it fill the width.
- 23d8a43: Simplified Chinese (Mandarin) page added.

## Dec 15: read-aloud wrong-language fix
- Pieter heard kk, ml, vi and ur read aloud like an English voice spelling letters. Cause: no voice for that language on the device, so the browser used English.
- 6912ea7: read-aloud never uses another language's voice; shows a note on adding one (Microsoft Edge has many).
- 3a7133c: waits for the voice list; a non-English page never speaks without its own voice. Pieter was asked to reload; if it still happens, ask which browser.

## Dec 18: share-your-story box
- 8672d14: "Share how this touched you" email link at the end of every language page (address set in `testimony-reader.js`, chosen by Pieter).

## Dec 20-22: Pieter's own sessions
- Pieter added German, Mandarin rewrite, Hindi, Japanese, Farsi, Brazilian Portuguese and Khmer editions, bilingual language labels on the home page, aggregate page views, and published Hard Questions essays 1 to 5 with home page cards and sitemap entries (925c063 to 5cf941a).

## Dec 22: Hard Questions essays
- Pieter asked for eight articles on hard questions Christians face (why bad things happen to good people, with the horse parable and Singapore vs Indonesia; why God doesn't step in more; religion misrepresenting the Father; grace and truth; the truth sets you free; faith and works; reading the Bible in context; let God be true).
- English drafts written in a Claude Doc. Essays 1 to 5 are now live. Drafts 6 to 8 are in `_handoff/hard-questions-drafts-6-8.md`.

## Open items
1. Essays 6 to 8: wait on Pieter's review. Two questions in the drafts file (1 Cor 14:34 "the wives" vs Phil 4:3 "these women"; the tongues reading). Publish like 1 to 5 only on his yes.
2. Essay translations into the other languages: not started. Ask which languages.
3. Branch `arabic-edition-draft`: 13 unmerged commits from Dec 7. Ask before merging or deleting. Branch `claude/project-thread-wlz2os` is old and already contained in `main`.
4. Newer language pages (de, fa, hi, ja, km, pt) were added outside these sessions. km loads only `testimony-km.js`, not the shared reader, read-aloud and share-box scripts. Offer to check, don't change without asking.
5. Old surge.sh copy still online (Pieter's call). Larger wedding photo would help. The th proposal caption shows only the generic "AI-assisted illustration" text (old, untouched).
6. PDFs: rebuild with `tools/build-pdfs.py` only when Pieter wants it.
