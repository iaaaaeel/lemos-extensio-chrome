chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "reset-bg",
    title: "Restaurar fondo blanco",
    contexts: ["page"]
  });
});

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["content.js"]
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "reset-bg" && tab.id) {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => { document.body.style.backgroundColor = "white"; }
    });
  }
});