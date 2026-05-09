// ============================================================
//  KeyFlip – Popup Script
// ============================================================

// ---- Inline keymap ----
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
    if (map[two] !== undefined) { result += map[two]; i += 2; }
    else {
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

// ---- DOM refs ----
const inputEl         = document.getElementById('input');
const outputWrap      = document.getElementById('output-wrap');
const outputText      = document.getElementById('output-text');
const outputPH        = document.getElementById('output-placeholder');
const copyBtn         = document.getElementById('copy-btn');
const dirBadge        = document.getElementById('dir-badge');
const dirText         = document.getElementById('dir-text');
const flipBtn         = document.getElementById('btn-flip');
const flipPageBtn     = document.getElementById('btn-flip-page');
const flipCopyBtn     = document.getElementById('btn-flip-copy');

// ---- Show result ----
function showResult(converted, direction) {
  outputText.textContent = converted;
  outputText.style.display = 'block';
  outputPH.style.display  = 'none';
  copyBtn.style.display   = 'block';
  outputWrap.classList.add('has-result');

  dirText.textContent = direction;
  dirBadge.className = 'dir-badge ' + (direction === 'ar→en' ? 'en' : 'ar');

  // Flash feedback
  outputWrap.classList.add('flash');
  setTimeout(() => outputWrap.classList.remove('flash'), 300);
}

// ---- Manual flip ----
flipBtn.addEventListener('click', () => {
  const text = inputEl.value.trim();
  if (!text) { inputEl.focus(); return; }
  const { converted, direction } = flipText(text);
  showResult(converted, direction);
});

// Live preview as user types (debounced)
let debounce;
inputEl.addEventListener('input', () => {
  clearTimeout(debounce);
  debounce = setTimeout(() => {
    const text = inputEl.value.trim();
    if (text.length > 2) {
      const { converted, direction } = flipText(text);
      showResult(converted, direction);
    }
  }, 400);
});

// ---- Copy ----
copyBtn.addEventListener('click', async () => {
  const text = outputText.textContent;
  await navigator.clipboard.writeText(text);
  const orig = copyBtn.textContent;
  copyBtn.textContent = '✓ copied!';
  copyBtn.style.color = '#4ade80';
  setTimeout(() => {
    copyBtn.textContent = orig;
    copyBtn.style.color = '';
  }, 1500);
});

// ---- Flip on active page (send to content script) ----
async function sendToPage(copyAfter = false) {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) return;

  try {
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'flip' });
    if (response?.ok) {
      showResult(response.converted, response.direction);
      if (copyAfter) {
        await navigator.clipboard.writeText(response.converted);
      }
    } else {
      // No selection on page – show hint
      outputText.textContent = response?.error || 'No text selected on page';
      outputText.style.display = 'block';
      outputPH.style.display = 'none';
      copyBtn.style.display = 'none';
      outputWrap.classList.remove('has-result');
    }
  } catch {
    outputText.textContent = 'Cannot access this page. Try a regular website.';
    outputText.style.display = 'block';
    outputPH.style.display = 'none';
    copyBtn.style.display = 'none';
    outputWrap.classList.remove('has-result');
  }
}

flipPageBtn.addEventListener('click', () => sendToPage(false));
flipCopyBtn.addEventListener('click', () => sendToPage(true));

// ---- Enter key in textarea ----
inputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    flipBtn.click();
  }
});