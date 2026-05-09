// ============================================================
//  KeyFlip – Background Service Worker
//  Handles:
//    1. Keyboard command (⌘+Shift+K)
//    2. Right-click context menu on selected text
//    3. Auto-injects content script if missing
// ============================================================

const RESTRICTED_PREFIXES = [
  'chrome://',
  'chrome-extension://',
  'edge://',
  'about:',
  'https://chromewebstore.google.com',
  'https://chrome.google.com/webstore',
];

function isRestricted(url) {
  if (!url) return true;
  return RESTRICTED_PREFIXES.some(p => url.startsWith(p));
}

// ---- Setup: install + create context menu ----
chrome.runtime.onInstalled.addListener(() => {
  console.log('[KeyFlip] installed.');

  // Right-click menu: Flip selected text
  chrome.contextMenus.create({
    id: 'keyflip-flip-selection',
    title: '⌨ Flip text (Arabic ↔ English)',
    contexts: ['selection'],
  });

  // Right-click menu: Undo last flip (always available, even without selection)
  chrome.contextMenus.create({
    id: 'keyflip-undo',
    title: '↶ Undo last KeyFlip',
    contexts: ['editable'],
  });
});

// ---- Ensure content script is loaded in the tab ----
async function ensureContentScript(tabId) {
  try {
    await chrome.tabs.sendMessage(tabId, { action: 'ping' });
    return true;
  } catch {
    try {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ['content.js'],
      });
      console.log('[KeyFlip] content.js injected into tab', tabId);
      return true;
    } catch (err) {
      console.error('[KeyFlip] failed to inject content script:', err);
      return false;
    }
  }
}

// ---- Trigger flip in the active tab ----
async function triggerFlip(tab) {
  if (!tab?.id) return;
  if (isRestricted(tab.url)) {
    console.warn('[KeyFlip] cannot run on restricted page:', tab.url);
    return;
  }

  const ready = await ensureContentScript(tab.id);
  if (!ready) return;

  await new Promise(r => setTimeout(r, 50));

  try {
    await chrome.tabs.sendMessage(tab.id, { action: 'flip' });
  } catch (err) {
    console.error('[KeyFlip] flip message failed:', err);
  }
}

// ---- Listener: keyboard shortcut ----
// ---- Trigger undo in the active tab ----
async function triggerUndo(tab) {
  if (!tab?.id) return;
  if (isRestricted(tab.url)) return;

  const ready = await ensureContentScript(tab.id);
  if (!ready) return;

  await new Promise(r => setTimeout(r, 50));

  try {
    await chrome.tabs.sendMessage(tab.id, { action: 'undo' });
  } catch (err) {
    console.error('[KeyFlip] undo message failed:', err);
  }
}

chrome.commands.onCommand.addListener(async (command) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (command === 'flip-text') {
    await triggerFlip(tab);
  } else if (command === 'undo-flip') {
    await triggerUndo(tab);
  }
});

// ---- Listener: right-click menu ----
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === 'keyflip-flip-selection') {
    await triggerFlip(tab);
  } else if (info.menuItemId === 'keyflip-undo') {
    await triggerUndo(tab);
  }
});
