# LAIMA — online store (client project)

Store for **Laima Collection** (Instagram @laima_co, «Женская Одежда ОНЛАЙН МАГАЗИН», 54,5K followers, 2 785 posts; bio «Made in Kazakhstan 🪡 +7-775-511-33-55 · Сошьем по Вашим меркам · Участники модных показов MBFW и VisaFWA · г.Алматы · mssg.me/laimacollection»). Own production in Almaty: dresses from Italian cotton / viscose / silk / linen, velvet & velour, sets, hand knits. Captions: price in ₸, fabric, sizes, «По всем вопросам — WhatsApp». Highlights: online only, no fitting; delivery after full payment via Казпочта or «Рика» with a waybill; pickup in Almaty; no discounts (same model in different fabrics = different price); own size chart («Наша сетка»). The owner of this repo is a developer (studio Superio) building a demo for the client.

Brief (2026-12-01): same style as ~/Desktop/brooklyn (premium, white, onebyone.ua), **mobile first**, **two languages: Russian + Kazakh**, content from the last ~4 months of Instagram.

**Talk to the user in Russian.** Site copy: RU (default, no prefix) + KZ (`/kz/…`). Every visible string needs both languages. Read `docs/STATUS.md` first.

## Commands
```bash
./scripts/restart.sh                        # npm run build + restart production preview on :3056
npm run dev -- -p 3057                      # dev
npm run lint && npx tsc --noEmit            # must stay clean
PY=~/Desktop/nudes/research/.venv/bin/python
$PY -I scripts/frames.py <code> …   # research/vids.json → 10 frames per reel research/raw/<code>_f0…f9.jpg (CDN URLs expire → re-scrape)
$PY -I scripts/fetch.py <code> …    # research/ig.json → carousel/cover photos research/raw/<code>_<i>.jpg
$PY -I scripts/rows.py <name> <codes…>   # contact sheets
$PY -I scripts/build.py             # scripts/catalog.py + research/raw → src/data/catalog.json + public/images/{p,ed}
$PY -I scripts/reels.py <code>[:start] …  # muted loops → public/video
$PY -I scripts/brand.py             # icon.png, apple-icon.png, [lang]/opengraph-image.jpg
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules`. Code copied from ~/Desktop/brooklyn. Playwright: `http://127.0.0.1:3056`.

GitHub: plvn-code/laima (public, `~/.local/bin/gh`). Vercel: vladgogal account, project **laima-co** (framework nextjs + SSO off set via API PATCH /v9/projects). Deploy: `vercel --global-config ~/.vercel-crm deploy --prod --yes`, then **re-point the alias**: `vercel --global-config ~/.vercel-crm alias set <deployment url> laima-co.vercel.app` → https://laima-co.vercel.app (laima.vercel.app belongs to someone else; deployment URLs start with `laima-…`). CLI deploys only. Env NEXT_PUBLIC_SITE_URL=https://laima-co.vercel.app; noindex until launch. Commit + push + deploy after each finished task.

## i18n
- `src/middleware.ts`: un-prefixed paths are rewritten to `/ru/…`, `/kz/…` passes, `/ru/…` 308 → clean URL. App tree `src/app/[lang]/…` (root layout lives there; `<html lang="ru|kk">`).
- `src/lib/i18n.ts` — `tr(lang, ru, kz)`, `lp(lang, path)`, `basePath`. Client: `useLang()` from `src/lib/lang.tsx` → `{ lang, t, lp }`.
- Catalogue texts are `{ru, kz}`; `localize(p, lang)`. Bag stores ids (part/colour/size) → labels resolved per language (`lineText`).
- Switch: header «РУС ҚАЗ» (desktop), compact link next to the burger on phones, menu top, footer.

## Design
- Brooklyn layout (note bar, header, 3-slide hero, rails, tiles, editorial, statement, reels, shop block, footer). Logo = their script «Laima» traced from the avatar → `public/brand/laima.png` used as CSS mask (plum `--brand #4f3543` on solid header/footer). `--soft #f8f2f1` blush blocks.
- Home: hero (velvet campaign / Italian dresses / made to measure) → новинки → 4 categories → «Бархатный сезон» editorial + velvet rail → statement Made in Kazakhstan → reels → real reviews (from highlight «Отзывы», original language) → order block → footer.

## Data
- `scripts/catalog.py` hand-curated: 44 models (dresses · velvet · sets · knit), names/leads RU+KZ, fabric key, price ₸ (None → «Цену уточняйте»), sizes (empty → only «Подберите мне» / «По моим меркам»), colours, `parts` (sets sold by pieces). ED = velvet campaign carousel (DcqMhjWiDCe_*) + reel frames. Raw frames deleted after build.
- Never invent facts.

## Orders
`/checkout` → `api/orders` (prices from the catalogue, text in the customer's language). With `TELEGRAM_BOT_TOKEN`+`TELEGRAM_CHAT_ID` → Telegram; without (current) → `direct: true` → «Отправить в WhatsApp» (wa.me/77755113355 prefilled). PDP also has «Заказать в WhatsApp» with a prefilled message.

## Rules
- Never put state-driven classes on a `[data-reveal]` element.
- Check 390 px and 1440 px, RU and KZ, after visible changes.
