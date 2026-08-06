let nextId = 1;

const SEED_LISTINGS = [
  { title: "Mortal Kombat 1", price: 45, seller: "RetroGamer", condition: "New" },
  { title: "Minecraft", price: 20, seller: "BlockMaster", condition: "New" },
  { title: "The Legend of Zelda: Breath of the Wild", price: 35, seller: "RetroGamer", condition: "Used - Like New" },
  { title: "FIFA 24", price: 30, seller: "SportsFan", condition: "New" },
  { title: "Super Mario Odyssey", price: 25, seller: "BlockMaster", condition: "Used - Good" },
];

// Everything below lives only in this renderer process's memory.
// Nothing here is ever written to localStorage, a file, or a database.
let listings = SEED_LISTINGS.map((item) => ({ ...item, id: nextId++ }));
let purchases = [];
let selectedListingId = null;

const listingsEl = document.getElementById("listings");
const purchasesEl = document.getElementById("purchases");
const statusEl = document.getElementById("status");
const titleInput = document.getElementById("titleInput");
const priceInput = document.getElementById("priceInput");
const sellerInput = document.getElementById("sellerInput");

function renderAll() {
  listingsEl.innerHTML = "";
  for (const item of listings) {
    const li = document.createElement("li");
    li.textContent = `${item.title} — $${item.price} — by ${item.seller} (${item.condition})`;
    li.dataset.id = item.id;
    if (item.id === selectedListingId) li.classList.add("selected");
    li.addEventListener("click", () => {
      selectedListingId = item.id;
      renderAll();
    });
    listingsEl.appendChild(li);
  }

  purchasesEl.innerHTML = "";
  for (const item of purchases) {
    const li = document.createElement("li");
    li.textContent = `${item.title} — $${item.price}`;
    purchasesEl.appendChild(li);
  }

  statusEl.textContent =
    `Listings in RAM: ${listings.length} | Purchases in RAM: ${purchases.length} ` +
    "— this data disappears on restart.";
}

document.getElementById("listBtn").addEventListener("click", () => {
  const title = titleInput.value.trim();
  const price = parseFloat(priceInput.value);
  const seller = sellerInput.value.trim() || "Anonymous";

  if (!title) {
    alert("Enter a game title before listing it for sale.");
    return;
  }
  if (Number.isNaN(price)) {
    alert("Enter a numeric price.");
    return;
  }

  listings.push({ id: nextId++, title, price, seller, condition: "User listing" });
  titleInput.value = "";
  priceInput.value = "";
  sellerInput.value = "";
  renderAll();
});

document.getElementById("buyBtn").addEventListener("click", () => {
  if (selectedListingId === null) {
    alert("Select a listing to buy first.");
    return;
  }
  const index = listings.findIndex((item) => item.id === selectedListingId);
  if (index === -1) return;
  const [item] = listings.splice(index, 1);
  purchases.push(item);
  selectedListingId = null;
  renderAll();
});

document.getElementById("restartBtn").addEventListener("click", () => {
  const confirmed = confirm(
    "This simulates stopping and restarting the app.\n" +
      "All listings you added and all purchases will be gone.\n\nContinue?"
  );
  if (confirmed) window.api.restartApp();
});

renderAll();
