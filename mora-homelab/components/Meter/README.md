How full something is right now, as segmented blocks with the real value beside it.

- **You provide:** a name, a value from 0 to 100 in `--v`, and the readable value on the right. Give the bar `role="meter"` and the aria values.
- The colour scale is fixed to the track, so yellow always means past half and red means nearly full.
- Set `--l` and `--r` on the row to widen the name and value columns. Rows in one stack share the same widths.
- Use `is-flat` for progress, where full is good.
