# Spinnaker (free theme, bold)

Working name Spinnaker (id `spinnaker`), folder `theme-bold`. One of four free themes on theme-core that differ by style
(Eric, 2026-11-16): minimal, bold, classic and image-led. Free: `price: 0`, no sale fields, no category sections.

## Style

Big type and flat color blocks. Headlines in Syne ExtraBold (wide, heavy, sentence case, tight tracking) as large as the
screen allows; sections sit edge to edge on blocks of vermilion, sunshine yellow, deep ink and blush; cards and controls
have 2 px ink outlines and solid offset shadows. Not street: no condensed capitals, no black and white with an acid
accent, no monospace, no marquees or tickers; rounded corners and warm colors instead of square and stark.

- **Fonts:** Syne (headings, 800) and Outfit (body), both in Wave's font catalog with their fallback metrics.
- **Palette:** page #fffefb, ink #1d1630, vermilion accent #d63513 (white labels, 4.8:1), accent-strong #b52c0d,
  sunshine highlight #ffc93c, blush accent-soft #ffe0d4, sand #f6f1e8, tile #efe8dc, accent text #c22f10.
- **Block colors:** sections offer `accent`, `highlight`, `dark`, `soft`, `sand` and `page`, each a set of theme tokens
  (so the Theme tab recolors them); inside a block the ui-kit tokens are remapped for contrast (buttons turn sunshine on
  vermilion and ink, ink on sunshine).

## Sections

| Section | What it does | Data |
|---|---|---|
| `color_hero` | Words on one color block, photo or a drawn pattern on another | Settings; store name when the title is empty |
| `category_tiles` | Categories as big color tiles with photo circles | Swell categories |
| `product_band` | Product grid or rail on a color band; outlined cards with offset shadows (the name, a reviews app's stars under it, the price pill); on a page's own list, count, sort, folded filters and pages | Swell products, prices, stock, swatches, rating |
| `statement_block` | Two lines of brand voice in two colors, round sticker | Settings |
| `color_split` | Photo beside a color block with words and a button | Settings |
| `feature_blocks` | Up to 4 points on colored blocks with big numbers | Settings (merchant's words) |
| `product_stage` | Product page: photos on a color tile, buy box on a color block, name set huge; the buy box is the core product blocks (ProductInfo, 2026-11-25): up-sells, attributes, promises, notes (collapsible rows), text, app blocks, styled by the section | Swell product |
| `collection_masthead` | Category name huge on a color band, subcategories, photo circle | Swell category |

Templates: home, product, collection, cart. Groups: core announcement + header; core footer on ink with sunshine
buttons. Everything else comes from theme-core. No new Store text keys.

Theme settings (`settings_content.json`): `sticky_header`, `card_quick_add`, `card_photo_swap`, `card_swatches`,
`buy_quantity`.

## Gaps

- The core cart, search, account and blog sections keep their own (calmer) layouts; only their colors and type change.
- Category tiles look plain when a category has no image.
- No product zoom, quick view, reviews or mega menu (generic free theme).
