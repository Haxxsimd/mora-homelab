A terminal for the whole house. Dark panes, monospace, live numbers, and one pixel horse. Made for dashboards you glance at from across the room or check from your phone.

## Pick a board

| You want to know | Start from |
| --- | --- |
| How is everything? | `HomelabBoard` |
| What broke? | `OpsBoard` |
| Is the sun doing its job? | `EnergyBoard` |
| Is it cold, are the lights on? | `HouseBoard` |
| All of that, standing in a shop | `PhoneBoard` |

Each board uses only the components listed here. To make a new one, copy the closest, then swap panes.

## Pick a part

| You have | Use |
| --- | --- |
| A level, 0 to 100 | `Meter`. `Dial` if it should be read from a distance |
| A quota that resets | `UsageMeter` |
| The last two minutes | `Sparkline` |
| In and out over time | `NetHistory` |
| One value per day | `Heatmap` |
| Parts of a whole | `PartsBar` |
| One number that matters | `BigStat` |
| Something that happened | `LogStream` |
| Something you must act on | `AlertList` |
| No fresh number | `States` |

## Words

- Interface text is lowercase and short: `machines`, `main rig`, `refresh 2s`.
- Join facts with ` · `: "Debian 13 trixie · KDE".
- Be specific. "31/128 GB" beats "disk OK". A missing value is `—`.
- Say when data isn't real. Demo numbers get a `demo values` pill in `TopBar`.
- Problems are plain sentences with a next step: "412 ms per write, normally 9 ms. Check the cable first."
- No emoji. No exclamation marks.

## Colour

- Page is `bg`, containers are `pane`. Hairlines separate things, not shadows.
- Text is `fg`. Small secondary text is `dim-text`. Keep `dim` for glyphs, outlines and type of 24px or more.
- One accent per pane, chosen by subject: `green` machines and health, `cyan` places and network, `amber` limits and energy, `violet` audio and code.
- `red` means broken right now. A board with nothing wrong has no red pane.
- Colour never carries a state alone. Add a word, a number or a shape.
- `heat-0` to `heat-4` are for `Heatmap` only. `yellow` belongs to the load meter.
- `dala-*`, `night-*` and `grass-*` are paint for pixel art. Don't use them for states.
- `terminal` is the main theme. `paper` is for printing and bright rooms, and pixel scenes keep their colours in both.

## Type

- JetBrains Mono does nearly everything, in `body` at 13px.
- VT323 is for names and headline values: `host` at 28px, `big` at 46px, `screen` at 96px. Never smaller than 28px and never for sentences.
- Turn on tabular numbers wherever a value updates, so nothing jitters.

## Layout

- `Board` has 12 columns. Rows add up to 12: 7 + 5, 8 + 4, 4 + 4 + 4.
- Panes sit `space-12` apart sideways and `space-16` apart vertically, so titles clear the border above.
- Corners shrink with the thing: `radius-8` pane, `radius-6` card, `radius-4` button, `radius-2` bar.
- Everything drawn is made of blocks: meters in 5px cells, histories in 3px cells, days in squares. New charts should be blocks too.
- One column under 900px, in source order.

## Motion and focus

- Meters ease to a new value in 0.8s and jump when reduced motion is on.
- Hover changes colour only.
- Keyboard focus is a solid 2px `cyan` ring, 2px away.

## Pictures

- The Dala horse is the mark. Always pixels, always facing left. Files are in `assets/Mark`.
- One scene per board, from `assets/Scenes`. Weather sprites are in `assets/Weather`.
- There is no icon set. Use words, `↓` `↑` `·` `—` and tree glyphs, or draw a small sprite.

## Using it in plain HTML

Load the tokens as CSS variables, then `components/bundle.css`, then write normal HTML with `mo-` classes. No framework. Only `Player` needs JavaScript. Set the theme with `data-theme="terminal"` or `data-theme="paper"` on `<html>`.
