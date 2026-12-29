What a pane shows when there is no fresh number: connecting, unreachable, empty, stale.

- **Connecting:** only for the first load. After that keep the old values and mark them stale.
- **Unreachable:** since when, which address, what to try.
- **Empty:** what would normally be here and how to get it.
- **Stale:** old values go grey (`is-stale`) and the age is printed. Never show an old number as if it were live.
