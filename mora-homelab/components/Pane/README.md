The box everything lives in: accent border, title set into the top edge, small tag on the right.

`<section class="mo-pane is-green"><h2><sup>1</sup>machines</h2><span class="mo-tag">refresh 2s</span>…</section>`

- **You provide:** a one-word lowercase title, an accent class, the content. The number and tag are optional.
- The number is the key that jumps to the pane. Leave it out if no key does.
- Pick the accent by subject: `is-green` machines, `is-cyan` places and network, `is-amber` limits and energy, `is-violet` audio and code.
- `is-red` is for a pane that is failing right now. Take it off when the problem is gone.
- Don't put a pane inside a pane. Split with `mo-split` (dashed line) instead.
