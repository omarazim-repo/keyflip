// ============================================================
//  KeyFlip – Content Script
//  Injected into every page. Listens for Alt+C to flip text.
// ============================================================

// ---- Inline keymap (duplicated so content script is self-contained) ----
const EN_TO_AR_MAP = {
  'q': '\u0636',
  'w': '\u0635',
  'e': '\u062b',
  'r': '\u0642',
  't': '\u0641',
  'y': '\u063a',
  'u': '\u0639',
  'i': '\u0647',
  'o': '\u062e',
  'p': '\u062d',
  '[': '\u062c',
  ']': '\u062f',
  'a': '\u0634',
  's': '\u0633',
  'd': '\u064a',
  'f': '\u0628',
  'g': '\u0644',
  'h': '\u0627',
  'j': '\u062a',
  'k': '\u0646',
  'l': '\u0645',
  ';': '\u0643',
  '\'': '\u0637',
  'z': '\u0626',
  'x': '\u0621',
  'c': '\u0624',
  'v': '\u0631',
  'b': '\u0644\u0627',
  'n': '\u0649',
  'm': '\u0629',
  ',': '\u0648',
  '.': '\u0632',
  '/': '\u0638',
  'Q': '\u064e',
  'W': '\u064b',
  'E': '\u064f',
  'R': '\u064c',
  'T': '\u0644\u0625',
  'Y': '\u0625',
  'U': '\u2018',
  'I': '\u00f7',
  'O': '\u00d7',
  'P': '\u061b',
  '{': '<',
  '}': '>',
  'A': '\u0650',
  'S': '\u064d',
  'D': ']',
  'F': '[',
  'G': '\u0644\u0623',
  'H': '\u0623',
  'J': '\u0640',
  'K': '\u060c',
  'L': '/',
  ':': ':',
  '"': '"',
  'Z': '~',
  'X': '\u0652',
  'C': '}',
  'V': '{',
  'B': '\u0644\u0622',
  'N': '\u0622',
  'M': '\u2019',
  '<': ',',
  '>': '.',
  '?': '\u061f',
};

const AR_TO_EN_MAP = {
  '\u0636': 'q',
  '\u0635': 'w',
  '\u062b': 'e',
  '\u0642': 'r',
  '\u0641': 't',
  '\u063a': 'y',
  '\u0639': 'u',
  '\u0647': 'i',
  '\u062e': 'o',
  '\u062d': 'p',
  '\u062c': '[',
  '\u062f': ']',
  '\u0634': 'a',
  '\u0633': 's',
  '\u064a': 'd',
  '\u0628': 'f',
  '\u0644': 'g',
  '\u0627': 'h',
  '\u062a': 'j',
  '\u0646': 'k',
  '\u0645': 'l',
  '\u0643': ';',
  '\u0637': '\'',
  '\u0626': 'z',
  '\u0621': 'x',
  '\u0624': 'c',
  '\u0631': 'v',
  '\u0644\u0627': 'b',
  '\u0649': 'n',
  '\u0629': 'm',
  '\u0648': ',',
  '\u0632': '.',
  '\u0638': '/',
  '\u064e': 'Q',
  '\u064b': 'W',
  '\u064f': 'E',
  '\u064c': 'R',
  '\u0644\u0625': 'T',
  '\u0625': 'Y',
  '\u2018': 'U',
  '\u00f7': 'I',
  '\u00d7': 'O',
  '\u061b': 'P',
  '<': '{',
  '>': '}',
  '\u0650': 'A',
  '\u064d': 'S',
  ']': 'D',
  '[': 'F',
  '\u0644\u0623': 'G',
  '\u0623': 'H',
  '\u0640': 'J',
  '\u060c': 'K',
  '/': 'L',
  ':': ':',
  '"': '"',
  '~': 'Z',
  '\u0652': 'X',
  '}': 'C',
  '{': 'V',
  '\u0644\u0622': 'B',
  '\u0622': 'N',
  '\u2019': 'M',
  ',': '<',
  '.': '>',
  '\u061f': '?',
};

function isArabic(text) {
  const ar = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const en = (text.match(/[a-zA-Z]/g) || []).length;
  return ar > en;
}

function convertChars(text, map) {
  let result = '';
  let i = 0;
  while (i < text.length) {
    const two = text.slice(i, i + 2);
    if (map[two] !== undefined) {
      result += map[two];
      i += 2;
    } else {
      const one = text[i];
      result += map[one] !== undefined ? map[one] : one;
      i++;
    }
  }
  return result;
}

function flipText(text) {
  if (isArabic(text)) {
    return { converted: convertChars(text, AR_TO_EN_MAP), direction: 'ar→en' };
  } else {
    return { converted: convertChars(text, EN_TO_AR_MAP), direction: 'en→ar' };
  }
}

// ---- Toast notification ----
function showToast(message, direction) {
  // Remove existing toast
  const existing = document.getElementById('keyflip-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'keyflip-toast';

  const isAR = direction === 'en→ar';
  toast.style.cssText = `
    position: fixed;
    bottom: 28px;
    right: 28px;
    z-index: 2147483647;
    background: #0f0f0f;
    color: #f0f0f0;
    padding: 10px 16px;
    border-radius: 10px;
    font-family: 'Segoe UI', system-ui, sans-serif;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 10px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.35);
    border: 1px solid #2a2a2a;
    max-width: 340px;
    transition: opacity 0.3s ease;
    opacity: 0;
  `;

  const badge = document.createElement('span');
  badge.style.cssText = `
    background: ${isAR ? '#4ade80' : '#60a5fa'};
    color: #000;
    padding: 2px 7px;
    border-radius: 5px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
    white-space: nowrap;
  `;
  badge.textContent = direction.toUpperCase();

  const msg = document.createElement('span');
  msg.style.cssText = `flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`;
  msg.textContent = message;

  toast.appendChild(badge);
  toast.appendChild(msg);
  document.body.appendChild(toast);

  // Fade in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { toast.style.opacity = '1'; });
  });

  // Fade out after 2.5s
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ---- Replace selected text in active element ----
function replaceSelectedText(newText) {
  const el = document.activeElement;

  // Input / Textarea
  if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) {
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const before = el.value.slice(0, start);
    const after = el.value.slice(end);
    el.value = before + newText + after;
    el.setSelectionRange(start, start + newText.length);
    // Trigger React/Vue/etc. change events
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  // ContentEditable
  const sel = window.getSelection();
  if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(document.createTextNode(newText));
    sel.removeAllRanges();
    return true;
  }

  return false;
}

// ---- Get selected text ----
function getSelectedText() {
  const el = document.activeElement;

  if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) {
    return el.value.slice(el.selectionStart, el.selectionEnd);
  }

  return window.getSelection()?.toString() || '';
}

// ---- Undo history (last flip per page) ----
let lastFlip = null; // { element, originalText, convertedText, start, end, isContentEditable }

// ---- Perform the flip on currently selected text ----
function performFlip() {
  const selected = getSelectedText();
  const trimmed = selected.trim();

  if (!trimmed) {
    showToast('Select some text first!', 'warn');
    return { ok: false, error: 'No text selected' };
  }

  const { converted, direction } = flipText(selected);
  const el = document.activeElement;

  // Save undo state BEFORE replacement
  if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) {
    lastFlip = {
      element: el,
      originalText: selected,
      convertedText: converted,
      start: el.selectionStart,
      end: el.selectionEnd,
      isContentEditable: false,
    };
  } else {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
      lastFlip = {
        element: null,
        originalText: selected,
        convertedText: converted,
        isContentEditable: true,
      };
    }
  }

  const replaced = replaceSelectedText(converted);

  if (replaced) {
    showToast(`"${converted.slice(0, 40)}${converted.length > 40 ? '…' : ''}"`, direction);
  } else {
    navigator.clipboard.writeText(converted).then(() => {
      showToast(`Copied: "${converted.slice(0, 30)}…"`, direction);
    }).catch(() => {});
    lastFlip = null; // Can't undo a clipboard fallback
  }

  return { ok: true, converted, direction, replaced };
}

// ---- Undo the last flip ----
function performUndo() {
  if (!lastFlip) {
    showToast('Nothing to undo', 'warn');
    return { ok: false, error: 'Nothing to undo' };
  }

  const { element, originalText, convertedText, start, isContentEditable } = lastFlip;

  if (!isContentEditable && element) {
    // Input / Textarea
    const currentValue = element.value;
    const currentEnd = start + convertedText.length;
    const valueAtFlip = currentValue.slice(start, currentEnd);

    // Sanity check: only undo if the converted text is still there
    if (valueAtFlip === convertedText) {
      const before = currentValue.slice(0, start);
      const after  = currentValue.slice(currentEnd);
      element.value = before + originalText + after;
      element.setSelectionRange(start, start + originalText.length);
      element.dispatchEvent(new Event('input', { bubbles: true }));
      element.dispatchEvent(new Event('change', { bubbles: true }));
      showToast(`Undone: "${originalText.slice(0, 35)}${originalText.length > 35 ? '…' : ''}"`, 'undo');
      lastFlip = null;
      return { ok: true, undone: true };
    } else {
      showToast('Text changed — can\'t undo', 'warn');
      return { ok: false, error: 'Text was modified after flip' };
    }
  }

  // ContentEditable fallback: try selection-based undo
  const sel = window.getSelection();
  if (sel && sel.rangeCount > 0 && !sel.isCollapsed) {
    const selectedNow = sel.toString();
    if (selectedNow === convertedText) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(originalText));
      sel.removeAllRanges();
      showToast(`Undone: "${originalText.slice(0, 35)}…"`, 'undo');
      lastFlip = null;
      return { ok: true, undone: true };
    }
  }

  showToast('Select the flipped text first to undo', 'warn');
  return { ok: false, error: 'Need to re-select converted text' };
}

// ---- Listen for commands from background (keyboard shortcut) or popup ----
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.action === 'ping') {
    sendResponse({ ok: true, pong: true });
    return true;
  }
  if (msg.action === 'flip') {
    const result = performFlip();
    sendResponse(result);
    return true;
  }
  if (msg.action === 'undo') {
    const result = performUndo();
    sendResponse(result);
    return true;
  }
  return false;
});

// Mark presence on window so we can detect double-injection
window.__KEYFLIP_LOADED__ = true;
console.log('[KeyFlip] content script loaded on', location.hostname);