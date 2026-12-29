One small meter per CPU thread, to spot a single core stuck at 100%.

- **You provide:** one value per thread. Columns fit themselves to the width.
- Keep threads in number order. Sorting by load makes it jump around.
- Skip it on machines with four threads or fewer. A single `Meter` says the same.
