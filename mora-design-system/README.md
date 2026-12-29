A terminal that grew up in Dalarna. Mora has two voices: a quiet one for screens (dark panes, monospace, live numbers) and a loud one for print and social (concrete, skull, big condensed type). Pick one voice per piece and borrow at most one mark from the other.

## Pick a voice

| Making | Voice | Start from |
| --- | --- | --- |
| Dashboard, tool, docs, personal site | Terminal | `Pane`, `PaneGrid`, `StarterPage` |
| Poster, flyer, thumbnail, sticker, shirt | Poster | `Poster`, `Sticker`, `QuoteCard` |
| Invoice, CV, printed guide | Terminal in the `paper` theme | `Pane`, `DataTable`, `KeyValue` |

## Words

- Interface text is lowercase and short: `machines`, `main rig`, `refresh 2s`.
- Join facts with ` · `: "Debian 13 trixie · KDE".
- Be specific: "31/128 GB" beats "disk OK". Print a missing value as `—`.
- Say when data isn't real. Demo data gets a `demo values` pill.
- Longer text uses "I" and plain sentences. "I fix the thing, then I write down how."
- Poster lines are uppercase, seven words at most, Swedish or English but not mixed in one line.
- No emoji. No exclamation marks.

## Colour

- Page is `bg`, containers are `pane`, separated by hairlines rather than shadows.
- Text is `fg`. Anything small and secondary is `dim-text`. Keep `dim` for tree glyphs and type of 24px or more.
- Accents have jobs: `green` live, `cyan` links and places, `amber` limits, `red` trouble, `violet` play. One accent per pane.
- `yellow` belongs to the load meter.
- Never let colour carry a state alone. Add a number, a word or a shape.
- Print colours (`blood`, `concrete`, `bone`, `ink`, the `dala-*` set, `glow`) stay the same in both themes. Don't use them for interface states.
- `dala-red` is the loudest thing here. Give it a big block or leave it out.
- Don't set `blood` or `dala-red` type on `concrete`. Set the type in `bone` and put the red behind it.

## Type

- JetBrains Mono (`body`, `label`, `note`) does nearly all the work at 13px. Paragraphs people actually read use `reading` at 16px.
- VT323 (`host`, `big`, `screen`) is for names and one headline value. Never under 28px, and never for sentences.
- Barlow Condensed (`poster-head`, `poster-light`, `quote`) stays out of the interface.
- Use tabular numbers wherever a value updates.

## Layout and shape

- Pack things close: `space-12` between panes, `space-16` inside them, `space-2` to `space-10` between rows.
- Corners get smaller as things do: `radius-8` pane, `radius-6` card, `radius-4` button, `radius-2` bar. Print and photos are square.
- Pane titles sit in the border. Sections inside a pane are split by a dashed `line`.
- The only glow is `glow-live` on a status dot.
- Stripes come from the badge wings: two or three bars of unequal thickness. Use one set per piece.

## Motion and focus

- Hover changes colour only. Meters ease to a new value in 0.8s and jump when reduced motion is on.
- Keyboard focus is a solid 2px `cyan` ring with a 2px offset.

## Marks and pictures

- **99 Problems badge**: the loud logo. Use the files as they are; don't redraw or recolour parts of it.
- **Skull jaw**: traced from the mask. Works large, cropped off an edge, or tiny as `skull-px.svg`.
- **Dala horse**: the home mark. Always pixels, facing left.
- **Mask photos**: teal glow or hard black and white. Nothing else.
- There is no icon set. Use words, `↓` `↑` `·` `—` and tree glyphs. If you need a picture, draw a small pixel sprite.

## Using it in plain HTML

Load the tokens, then `components/bundle.css`, then write normal HTML with `mo-` classes. No framework and no JavaScript. Switch theme with `data-theme="terminal"` or `data-theme="paper"` on `<html>`.
