# Video Game Marketplace — disk-persisted demo (Phase 2)

The same Electron marketplace app as Phase 1 (`feat/ram-only`), but now
listings and purchases are saved to a JSON file on disk instead of living
only in memory.

- Catalog: Mortal Kombat 1, Minecraft, Zelda: BOTW, FIFA 24, Super Mario
  Odyssey, plus anything you list yourself.
- Storage: a single JSON file at Electron's standard per-user app-data
  path (`app.getPath("userData")`), e.g.
  `~/Library/Application Support/disk-persisted-marketplace/marketplace-data.json`
  on macOS. The app shows the exact path in its status bar.
- The main process owns the data file — it loads it on startup (seeding it
  if missing) and rewrites it after every listing/purchase.

## Run it

```
npm install
npm start
```

## See the persistence

1. List a game for sale and/or buy one of the seed listings.
2. Click **"Restart App (simulate stop)"** — same relaunch trick as
   Phase 1. This time your listings and purchases are still there,
   because they were written to disk, not just held in RAM.
3. Click **"Reset to Seed Catalog"** to explicitly clear the JSON file and
   go back to only the original 5 games — this is now the only way to
   lose data, instead of it happening automatically on every restart.
4. You can also inspect/delete the JSON file yourself at the path shown
   in the app to see the raw persisted data.

## Branch layout

`main` holds this disk-persisted version (Phase 2). The original RAM-only
version (Phase 1), where all activity disappeared on restart, lives on
`feat/ram-only`.
