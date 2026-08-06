# Video Game Marketplace — RAM-only demo (Phase 1)

A tiny desktop marketplace app built with Python + Tkinter. You can browse a
catalog of games (Mortal Kombat 1, Minecraft, Zelda: BOTW, FIFA 24, Super
Mario Odyssey), list your own game for sale, and buy listings.

**All of it lives only in RAM.** Listings you add and games you buy are held
in plain Python lists inside the running process. Nothing is written to a
file, database, or environment variable — so stopping the app throws all of
that away.

## Run it

No dependencies to install — Tkinter ships with Python.

```
python3 main.py
```

## See the RAM-only behavior

1. List a game for sale (fill in title/price/seller, click "List for Sale"),
   and/or buy one of the seed listings ("Buy Selected").
2. Click **"Restart App (simulate stop)"**. This fully terminates and
   relaunches the process (`os.execv`), the same as if you'd quit and
   reopened it.
3. Observe: the marketplace is back to only the original 5 seed listings,
   and "My purchases" is empty. Everything you did in step 1 is gone,
   because it only ever existed in that process's memory.

You can also just close the window and run `python3 main.py` again — same
result, since there's no hidden file or database backing any of this.

## Branch layout

This RAM-only prototype lives on `feat/ram-only`. `main` is kept clean and
reserved for a future phase that adds real (disk/database) persistence.
