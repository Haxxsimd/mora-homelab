Segmented level bar. Load runs green to yellow to red, usage runs amber to red.

Provide `.mo-meter` with three children: a label, `.mo-bar` and a value. Set the level with `--v` from 0 to 100 on the inner `<i>`. Change the label and value column widths with `--l` and `--r`. Add `is-usage` to the bar for quotas.

```html
<div class="mo-meter">
  <span>cpu</span>
  <div class="mo-bar" role="meter" aria-label="cpu" aria-valuenow="13" aria-valuemin="0" aria-valuemax="100"><i style="--v:13"></i></div>
  <span>13.1%</span>
</div>
```

- The load colours are pinned to the scale, not to the fill: a 13% bar is only green, a 91% bar reaches red.
- Always print the number. The colour alone says nothing to someone who can't tell red from green.
