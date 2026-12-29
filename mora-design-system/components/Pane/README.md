The base container: a hairline box with its name cut into the top border.

Provide an `<h2>` (with an optional `<sup>` number), an optional `.mo-tag` for the right side, then any content. Add one accent class to colour border and title: `is-green`, `is-cyan`, `is-amber`, `is-red`, `is-violet`.

```html
<section class="mo-pane is-green">
  <h2><sup>1</sup>machines</h2><span class="mo-tag">refresh 2s</span>
  …
</section>
```

- Do write titles in lowercase, one or two words.
- Do give each pane on a page its own accent, and keep that accent for the same subject everywhere.
- Don't nest panes. Inside one, use a dashed `line` divider or a `radius-6` card.
- The title sits on `bg`. If the pane is on another ground, set the title background to match.
