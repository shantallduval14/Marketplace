# Video Game Marketplace — RAM-only demo (Phase 1)

A tiny desktop marketplace app built with Electron. Browse a catalog of
games (Mortal Kombat 1, Minecraft, Zelda: BOTW, FIFA 24, Super Mario
Odyssey), list your own game for sale, and buy listings.

**All of it lives only in RAM.** Listings you add and games you buy are
held in plain JavaScript arrays inside the renderer process. Nothing is
written to `localStorage`, a file, or a database — so stopping the app
throws all of that away.

> This started as a Python/Tkinter prototype, but the system Python on
> macOS ships an old Tk (8.5) that renders completely blank windows on
> modern macOS — a known, unfixable-in-code bug. Electron (Chromium-based)
> sidesteps it entirely, which is why this app is Electron instead.

## Run it

```
npm install
npm start
```

## See the RAM-only behavior

1. List a game for sale (fill in title/price/seller, click "List for Sale"),
   and/or click a listing then "Buy Selected".
2. Click **"Restart App (simulate stop)"**. This fully quits and relaunches
   the Electron process (`app.relaunch()` + `app.exit()`), the same as if
   you'd quit and reopened it.
3. Observe: the marketplace is back to only the original 5 seed listings,
   and "My purchases" is empty. Everything you did in step 1 is gone,
   because it only ever existed in that process's memory.

You can also just close the window and run `npm start` again — same
result, since there's no hidden file or database backing any of this.

## Branch layout

This RAM-only prototype lives on `feat/ram-only`. `main` is kept clean and
reserved for a future phase that adds real (disk/database) persistence.
