const { app, BrowserWindow, ipcMain } = require("electron");
const fs = require("fs");
const path = require("path");

const SEED_LISTINGS = [
  { title: "Mortal Kombat 1", price: 45, seller: "RetroGamer", condition: "New" },
  { title: "Minecraft", price: 20, seller: "BlockMaster", condition: "New" },
  { title: "The Legend of Zelda: Breath of the Wild", price: 35, seller: "RetroGamer", condition: "Used - Like New" },
  { title: "FIFA 24", price: 30, seller: "SportsFan", condition: "New" },
  { title: "Super Mario Odyssey", price: 25, seller: "BlockMaster", condition: "Used - Good" },
];

let dataFilePath;
let state;

function seedState() {
  return {
    nextId: SEED_LISTINGS.length + 1,
    listings: SEED_LISTINGS.map((item, index) => ({ ...item, id: index + 1 })),
    purchases: [],
  };
}

function saveState() {
  fs.mkdirSync(path.dirname(dataFilePath), { recursive: true });
  fs.writeFileSync(dataFilePath, JSON.stringify(state, null, 2));
}

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(dataFilePath, "utf-8"));
  } catch {
    const fresh = seedState();
    state = fresh;
    saveState();
    return fresh;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 760,
    height: 520,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile("renderer/index.html");
}

ipcMain.handle("get-state", () => ({ ...state, dataFilePath }));

ipcMain.handle("list-for-sale", (event, { title, price, seller }) => {
  state.listings.push({ id: state.nextId++, title, price, seller, condition: "User listing" });
  saveState();
  return { ...state, dataFilePath };
});

ipcMain.handle("buy-listing", (event, id) => {
  const index = state.listings.findIndex((item) => item.id === id);
  if (index !== -1) {
    const [item] = state.listings.splice(index, 1);
    state.purchases.push(item);
    saveState();
  }
  return { ...state, dataFilePath };
});

ipcMain.handle("reset-catalog", () => {
  state = seedState();
  saveState();
  return { ...state, dataFilePath };
});

ipcMain.on("restart-app", () => {
  app.relaunch();
  app.exit(0);
});

app.whenReady().then(() => {
  dataFilePath = path.join(app.getPath("userData"), "marketplace-data.json");
  state = loadState();
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
