The page grid: 12 columns, and each pane says how many it takes.

`<main class="mo-board"><section class="mo-pane is-green" style="--w:7">…`

- Common splits are 7 + 5, 4 + 4 + 4 and 8 + 4. Every row adds up to 12.
- Wrap panes that stack in one column in `<div class="mo-lane" style="--w:5">`. Add `is-fill` to stretch the last one so the bottoms line up.
- Everything becomes one column under 900px, in source order. Put the pane you'd check from your phone first.
