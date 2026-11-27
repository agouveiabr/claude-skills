---
atualizado: 2026-11-03
uso: referência do comando /deslop — não é regra global
---
# De-slop de UI vibecoded

Como transformar uma UI genérica, com cara de IA, numa UI deliberada.

Método e checklists: valem para qualquer projeto e stack.

> O sistema de design do projeto (design.md, tokens, tema shadcn, Figma) sempre vence este arquivo.

# Método e checklists

## A1. Processo (a ordem importa)

1. **Tokens first, screens second.** Define spacing, colour, symbols, type, structure as named tokens. Never hand-tune values per screen.
2. **One token group at a time:** Spacing → Colour → Symbols → Type → Structure. Re-check the whole screen after each group.
3. **Everything references a token.** If a value is not in the project tokens, add a token or reuse one. No magic numbers.
4. **Remove before adding.** Delete emojis-as-icons, default shadows, and stray borders before adding new decoration.

## A2. Checklist mobile (antes → depois)

Run this on any vibecoded screen:

- [ ] Grey card on grey background? → add canvas/surface contrast
- [ ] Drop shadows? → remove (Shadow 0%)
- [ ] Emojis as icons? → replace with glyphs
- [ ] More than one font family or 3+ text sizes? → collapse to the type tokens
- [ ] Mixed radii or random paddings? → snap to spacing tokens
- [ ] Every card a different colour? → one accent surface per screen
- [ ] Default solid bottom bar? → glass/floating tab bar
- [ ] Section gaps not all equal (e.g. 16/20/17/21)? → snap to one value
- [ ] 4–5 tiny metrics in one row? → 2×2 grid with bar + status word
- [ ] Header repeats app name, date or intro text? → one greeting line
- [ ] Primary action buried in the header? → central button in the nav
- [ ] Screen doesn't answer "what do I do now?" first? → reorder by importance
- [ ] No identity element? → add one mascot/illustration to the hero

## A3. Medir antes de mexer

1. List every vertical gap and padding (measurement overlay, or read the code).
2. Pick one value and snap all section gaps to it; keep one smaller value for intra-card gaps.
3. Pick one radius and apply it to all cards.
4. Collapse repeated small items into a grid; cut anything under ~11pt.

## A4. Regras e checklist desktop / web (recomendação, não medido)

> Only Caso E comes from a video. Everything below is my recommendation for desktop, based on common practice. Adjust to your product.

**Layout**
- App shell: fixed **sidebar 240–260 px**, top row with breadcrumb/page name, content area scrolls.
- Content: fluid grid, 12 columns, `max-width` 1200–1440 for readable pages; dashboards can be fluid.
- Card grid: 4 → 2 → 1 columns as the width shrinks.
- Below ~1024 px: sidebar becomes an icon rail or a drawer. Tables scroll horizontally inside their card.

**Spacing scale** (use only these): 4, 8, 12, 16, 24, 32, 48.
- Card padding 20–24, gap between cards 16–24, between sections 32–48, nav item padding 8×12.
- Mobile values from the cases (Gutter 20–24, Radius 28) are too large here.

**Radius:** 12 cards, 8 controls/inputs/nav rows, full pill only for tags and avatars.

**Type** (one family, sans, tabular numerals for numbers)
- Page heading 24–32, light or regular weight; card title 14–16 medium; body 14; secondary/label 12–13 muted; stats 28–32.
- Mono 12 for deltas, axis labels, keycaps.
- Sentence case. Uppercase tracked labels only for tiny section dividers, if at all.

**Dark theme starting points** (approx): canvas `#0F0F10`, surface `#151516`, border `1px rgba(255,255,255,0.06)`, text `#EDEDED`, secondary text `#8A8A8E`. Light theme: invert with a warm off-white canvas, not pure white.

**Density:** nav and table rows 32–36 px high; don't use mobile 98 px rows. Show more data per screen, but keep a 24 px gap between groups.

**Interaction** (the part mobile rules don't cover)
- Every clickable thing has `:hover` and a visible `:focus-visible` ring; active nav item has a distinct but quiet state.
- Keyboard: `⌘K` search/command palette, shortcuts displayed as keycaps, logical tab order.
- Charts: tooltip on hover, crosshair or highlighted point, legend toggles series.
- Loading skeletons, empty states with one action, error states inline.

**Charts**
- Line for trends over time, bars for category comparison. Thin strokes (1.5–2 px), muted gridlines and axes, no glow, no gradient fills unless very subtle.
- At most 5 series, each a distinct hue from one palette; label directly or via a legend with dots.

**Checklist additions (desktop)**
- [ ] Gradient or glow on background, cards or text? → remove
- [ ] Emoji in headings, labels, stats or nav? → remove
- [ ] Hard-to-scan uppercase labels? → sentence case, muted
- [ ] Coloured badges for counts? → plain muted number
- [ ] Section gaps from random values (13/26/38/46)? → snap to the scale
- [ ] No hover/focus states? → add
- [ ] Layout only works at one width? → test 1440, 1024, 768
- [ ] Decorative chart that supports no decision? → delete or make it a control
- [ ] Marketing words ("AI-powered", "!!") in working UI? → remove
- [ ] Status colours mixed with decoration? → semantic only (green done, orange waiting, red late)
- [ ] Landing: cream + terracotta + serif + 3 feature cards + "New" badge? → one message, one action, one font
- [ ] Landing: claims ("Loved by 10,000+")? → live count or concrete statement
- [ ] Headline hierarchy via italic/second font? → opacity (dim secondary words)

