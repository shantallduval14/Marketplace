const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  getState: () => ipcRenderer.invoke("get-state"),
  listForSale: (item) => ipcRenderer.invoke("list-for-sale", item),
  buyListing: (id) => ipcRenderer.invoke("buy-listing", id),
  resetCatalog: () => ipcRenderer.invoke("reset-catalog"),
  restartApp: () => ipcRenderer.send("restart-app"),
});
