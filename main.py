import itertools
import os
import sys
import tkinter as tk
from tkinter import messagebox, ttk

_id_counter = itertools.count(1)

SEED_LISTINGS = [
    {"title": "Mortal Kombat 1", "price": 45, "seller": "RetroGamer", "condition": "New"},
    {"title": "Minecraft", "price": 20, "seller": "BlockMaster", "condition": "New"},
    {"title": "The Legend of Zelda: Breath of the Wild", "price": 35, "seller": "RetroGamer", "condition": "Used - Like New"},
    {"title": "FIFA 24", "price": 30, "seller": "SportsFan", "condition": "New"},
    {"title": "Super Mario Odyssey", "price": 25, "seller": "BlockMaster", "condition": "Used - Good"},
]


class MarketplaceApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Video Game Marketplace (RAM-only demo)")
        self.root.geometry("720x480")

        # Everything below lives in plain Python objects in process memory.
        # Nothing here is ever written to a file, database, or env var.
        self.listings = [dict(item, id=next(_id_counter)) for item in SEED_LISTINGS]
        self.purchases = []

        self._build_ui()
        self._refresh_all()

    def _build_ui(self):
        root = self.root
        root.columnconfigure(0, weight=2)
        root.columnconfigure(1, weight=1)
        root.rowconfigure(0, weight=1)

        # --- Left: marketplace listings ---
        left = ttk.Frame(root, padding=10)
        left.grid(row=0, column=0, sticky="nsew")
        left.rowconfigure(1, weight=1)
        left.columnconfigure(0, weight=1)

        ttk.Label(left, text="Marketplace listings", font=("", 12, "bold")).grid(row=0, column=0, sticky="w")

        self.listings_box = tk.Listbox(left, activestyle="dotbox")
        self.listings_box.grid(row=1, column=0, sticky="nsew", pady=(4, 4))
        scrollbar = ttk.Scrollbar(left, orient="vertical", command=self.listings_box.yview)
        scrollbar.grid(row=1, column=1, sticky="ns")
        self.listings_box.configure(yscrollcommand=scrollbar.set)

        ttk.Button(left, text="Buy Selected", command=self.on_buy_selected).grid(row=2, column=0, sticky="w")

        ttk.Label(left, text="My purchases", font=("", 12, "bold")).grid(row=3, column=0, sticky="w", pady=(12, 0))
        self.purchases_box = tk.Listbox(left, height=6)
        self.purchases_box.grid(row=4, column=0, sticky="nsew", pady=(4, 0))

        # --- Right: list a new game for sale + status/restart ---
        right = ttk.Frame(root, padding=10)
        right.grid(row=0, column=1, sticky="nsew")
        right.columnconfigure(0, weight=1)

        ttk.Label(right, text="List a game for sale", font=("", 12, "bold")).grid(row=0, column=0, sticky="w")

        ttk.Label(right, text="Title").grid(row=1, column=0, sticky="w", pady=(8, 0))
        self.title_entry = ttk.Entry(right)
        self.title_entry.grid(row=2, column=0, sticky="ew")

        ttk.Label(right, text="Price ($)").grid(row=3, column=0, sticky="w", pady=(8, 0))
        self.price_entry = ttk.Entry(right)
        self.price_entry.grid(row=4, column=0, sticky="ew")

        ttk.Label(right, text="Seller").grid(row=5, column=0, sticky="w", pady=(8, 0))
        self.seller_entry = ttk.Entry(right)
        self.seller_entry.grid(row=6, column=0, sticky="ew")

        ttk.Button(right, text="List for Sale", command=self.on_list_for_sale).grid(row=7, column=0, sticky="ew", pady=(10, 0))

        ttk.Separator(right, orient="horizontal").grid(row=8, column=0, sticky="ew", pady=16)

        ttk.Label(
            right,
            text="Everything above lives only in RAM.\nRestarting wipes it and restores\nonly the original seed catalog.",
            justify="left",
        ).grid(row=9, column=0, sticky="w")

        ttk.Button(right, text="Restart App (simulate stop)", command=self.on_restart).grid(
            row=10, column=0, sticky="ew", pady=(16, 0)
        )

        self.status_var = tk.StringVar()
        status_bar = ttk.Label(root, textvariable=self.status_var, relief="sunken", anchor="w", padding=4)
        status_bar.grid(row=1, column=0, columnspan=2, sticky="ew")

    def _refresh_all(self):
        self.listings_box.delete(0, tk.END)
        for item in self.listings:
            self.listings_box.insert(
                tk.END, f"{item['title']} — ${item['price']} — by {item['seller']} ({item['condition']})"
            )

        self.purchases_box.delete(0, tk.END)
        for item in self.purchases:
            self.purchases_box.insert(tk.END, f"{item['title']} — ${item['price']}")

        self.status_var.set(
            f"Listings in RAM: {len(self.listings)} | Purchases in RAM: {len(self.purchases)} "
            "— this data disappears on restart."
        )

    def on_list_for_sale(self):
        title = self.title_entry.get().strip()
        price_text = self.price_entry.get().strip()
        seller = self.seller_entry.get().strip() or "Anonymous"

        if not title:
            messagebox.showwarning("Missing title", "Enter a game title before listing it for sale.")
            return
        try:
            price = float(price_text)
        except ValueError:
            messagebox.showwarning("Invalid price", "Enter a numeric price.")
            return

        self.listings.append(
            {"id": next(_id_counter), "title": title, "price": price, "seller": seller, "condition": "User listing"}
        )
        self.title_entry.delete(0, tk.END)
        self.price_entry.delete(0, tk.END)
        self.seller_entry.delete(0, tk.END)
        self._refresh_all()

    def on_buy_selected(self):
        selection = self.listings_box.curselection()
        if not selection:
            messagebox.showinfo("No selection", "Select a listing to buy first.")
            return
        index = selection[0]
        item = self.listings.pop(index)
        self.purchases.append(item)
        self._refresh_all()

    def on_restart(self):
        if messagebox.askyesno(
            "Restart App",
            "This simulates stopping and restarting the app.\n"
            "All listings you added and all purchases will be gone.\n\nContinue?",
        ):
            os.execv(sys.executable, [sys.executable] + sys.argv)


def main():
    root = tk.Tk()
    MarketplaceApp(root)
    root.mainloop()


if __name__ == "__main__":
    main()
