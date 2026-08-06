let state = { listings: [], purchases: [], dataFilePath: "" };
let selectedListingId = null;

const listingsEl = document.getElementById("listings");
const purchasesEl = document.getElementById("purchases");
const statusEl = document.getElementById("status");
const pathEl = document.getElementById("dataPath");
const titleInput = document.getElementById("titleInput");
const priceInput = document.getElementById("priceInput");
const sellerInput = document.getElementById("sellerInput");

function render() {
  listingsEl.innerHTML = "";
  for (const item of state.listings) {
    const li = document.createElement("li");
    li.textContent = `${item.title} — $${item.price} — by ${item.seller} (${item.condition})`;
    li.dataset.id = item.id;
    if (item.id === selectedListingId) li.classList.add("selected");
    li.addEventListener("click", () => {
      selectedListingId = item.id;
      render();
    });
    listingsEl.appendChild(li);
  }

  purchasesEl.innerHTML = "";
  for (const item of state.purchases) {
    const li = document.createElement("li");
    li.textContent = `${item.title} — $${item.price}`;
    purchasesEl.appendChild(li);
  }

  statusEl.textContent =
    `Listings on disk: ${state.listings.length} | Purchases on disk: ${state.purchases.length} ` +
    "— this data survives restarts.";
  pathEl.textContent = `Saved to: ${state.dataFilePath}`;
}

async function refresh(promise) {
  state = await promise;
  render();
}

refresh(window.api.getState());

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

  refresh(window.api.listForSale({ title, price, seller }));
  titleInput.value = "";
  priceInput.value = "";
  sellerInput.value = "";
});

document.getElementById("buyBtn").addEventListener("click", () => {
  if (selectedListingId === null) {
    alert("Select a listing to buy first.");
    return;
  }
  refresh(window.api.buyListing(selectedListingId));
  selectedListingId = null;
});

document.getElementById("restartBtn").addEventListener("click", () => {
  const confirmed = confirm(
    "This simulates stopping and restarting the app.\n" +
      "Because everything is saved to disk, your listings and purchases " +
      "should still be there after it reopens.\n\nContinue?"
  );
  if (confirmed) window.api.restartApp();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  const confirmed = confirm(
    "This clears the saved data file and restores only the original seed catalog.\n\nContinue?"
  );
  if (confirmed) {
    selectedListingId = null;
    refresh(window.api.resetCatalog());
  }
});
