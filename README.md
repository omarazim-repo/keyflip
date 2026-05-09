<div align="center">

<img src="icons/icon128.png" alt="KeyFlip Logo" width="96" />

# KeyFlip

### Stop retyping. Just flip it.

**A Chrome extension that fixes text accidentally typed in the wrong keyboard layout — Arabic ↔ English — instantly.**

[![Version](https://img.shields.io/badge/version-1.3.0-blueviolet)]()
[![Manifest](https://img.shields.io/badge/manifest-v3-green)]()
[![License](https://img.shields.io/badge/license-MIT-blue)]()
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)]()

[Install](#-installation) · [Usage](#-usage) · [Features](#-features) · [العربية](#-بالعربي)

</div>

---

## 🤔 The Problem

You're typing fast, focused on your screen. You glance at the keyboard, then back at the screen — and find this:

```
Your input:    سيبسيب سيبسيب
You meant:     sdfsdf sdfsdf
```

Or the reverse:

```
Your input:    hkh ulv uf] hgu/dl lpl]
You meant:     انا عمر عبد العظيم محمد
```

You forgot to switch layouts. Now you have to delete everything and retype it.

**KeyFlip fixes this in one keystroke.**

---

## 👋 Why I built this

I'm a designer and developer who works in Arabic and English all day long. I'd glance at the keyboard while typing and look up to find a whole paragraph in the wrong layout — then delete and retype it. After the fifth time in one day, I built KeyFlip for myself. Sharing it in case you have the same problem.

— Omar

---

## ✨ Features

- ⌨️ **One-keystroke fix** — Select text, hit `⌘+Shift+K` (Mac) or `Ctrl+Shift+K` (Win/Linux), done.
- 🖱️ **Right-click menu** — Prefer the mouse? Right-click any selection to flip it.
- ↶ **Undo support** — Pressed it by mistake? `⌘+Shift+U` reverts your last flip.
- 🧠 **Auto-detection** — KeyFlip figures out the direction (AR→EN or EN→AR) automatically.
- 🪶 **Lightweight** — No tracking, no analytics, no network calls. ~25 KB total.
- 🌐 **Works everywhere** — Gmail, ChatGPT, Twitter, Google Docs, any text field on any site.
- 🎨 **Clean popup UI** — Type or paste text directly into the extension to flip it without touching a page.

---

## 📦 Installation

### Option A — From source (current)

1. Download or clone this repo:
   ```bash
   git clone https://github.com/omarazim-repo/keyflip.git
   ```
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select the `keyflip` folder
5. Pin KeyFlip to your toolbar (optional)

### Option B — Chrome Web Store

> 🚧 Coming soon — listing in review.

---

## 🚀 Usage

### Method 1: Keyboard shortcut

1. Select the broken text in any input field
2. Press **`⌘+Shift+K`** (Mac) or **`Ctrl+Shift+K`** (Windows/Linux)
3. Text is replaced in place ✨

### Method 2: Right-click

1. Select the text
2. Right-click → **"⌨ Flip text (Arabic ↔ English)"**

### Method 3: The popup

1. Click the KeyFlip icon in the toolbar
2. Paste or type text in the input field
3. Hit **Flip Text** and copy the result

### Undo

Made a mistake? Press **`⌘+Shift+U`** (Mac) or **`Ctrl+Shift+U`** (Win/Linux) to revert the last flip. You can also right-click in any text field → **"↶ Undo last KeyFlip"**.

### Customizing shortcuts

Don't like the default shortcuts? Visit `chrome://extensions/shortcuts` to remap them to anything you want.

---

## 🛠️ How it works

KeyFlip maps each character to its physical position on a standard QWERTY ↔ Arabic 101 keyboard layout. When you type `سيبسيب` thinking you're typing English, your fingers actually pressed the physical keys for `sdfsdf` — KeyFlip just looks up the mapping in reverse.

```
Physical key:  S         D         F
QWERTY layout: s         d         f
Arabic layout: س         ي         ب
```

The detection heuristic counts Arabic vs Latin characters in the selection and picks the conversion direction that makes sense. No AI, no APIs, no network — just a lookup table.

---

## 🗂️ Project structure

```
keyflip/
├── src/
│   ├── background.js     # Service worker — handles shortcuts & context menu
│   ├── content.js        # Injected into pages — does the actual flipping
│   ├── popup.html        # Toolbar popup UI
│   └── popup.js          # Popup logic
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── docs/
│   └── PRIVACY.md        # Privacy policy
├── manifest.json         # Chrome extension manifest (v3)
├── CHANGELOG.md
├── LICENSE
└── README.md
```

---

## 🧪 Development

This extension is pure vanilla JavaScript — no build step, no bundler.

```bash
# 1. Make your changes in src/
# 2. Go to chrome://extensions
# 3. Click the refresh icon on the KeyFlip card
# 4. Test on any page
```

**Debugging:**
- Service worker logs: click "service worker" link on the KeyFlip card in `chrome://extensions`
- Content script logs: regular DevTools console on any page
- Popup logs: right-click the KeyFlip icon → Inspect popup

---

## 🤝 Contributing

PRs welcome! Some ideas if you're looking for somewhere to start:

- [ ] Add more keyboard layouts (Hebrew, Russian, French AZERTY)
- [ ] Smart per-word detection (mixed-language paragraphs)
- [ ] Conversion history with copy buttons in the popup
- [ ] i18n for the popup UI (Arabic, French, etc.)
- [ ] Statistics ("you've fixed 247 typos")
- [ ] Light/dark theme toggle

Found a bug or have a feature idea? [Open an issue](../../issues/new/choose).

---

## 📜 License

[MIT](LICENSE) — do whatever you want with it.

---

## 🔒 Privacy

KeyFlip runs **100% locally**. It does not send any text, telemetry, or usage data anywhere. See [PRIVACY.md](docs/PRIVACY.md) for details.

---

<a id="-بالعربي"></a>

<div dir="rtl">

## 🇪🇬 بالعربي

### المشكلة

بتكتب وانت بايص على الكيبورد، وفجأة بترفع عينك تلاقي:

```
اللى كتبته:    سيبسيب سيبسيب
اللى قصدك:     sdfsdf sdfsdf
```

أو العكس:

```
اللى كتبته:    hkh ulv uf] hgu/dl lpl]
اللى قصدك:     انا عمر عبد العظيم محمد
```

نسيت تبدّل اللغة. ودلوقتى لازم تمسح كل ده وتعيد كتابته.

**KeyFlip بيحلّها بضغطة واحدة.**

### المميزات

- ⌨️ **إصلاح بضغطة واحدة** — حدد النص، اضغط `⌘+Shift+K` (ماك) أو `Ctrl+Shift+K` (ويندوز)
- 🖱️ **قائمة كليك يمين** — تفضّل الماوس؟ كليك يمين على أى نص محدد
- ↶ **تراجع (Undo)** — ضغطت بالغلط؟ `⌘+Shift+U` يرجّع آخر تحويل
- 🧠 **اكتشاف تلقائى** — بيعرف الاتجاه (عربى لإنجليزى أو العكس) من غير ما تختار
- 🪶 **خفيف وآمن** — مفيش تتبّع، مفيش تحليلات، مفيش اتصال بالإنترنت
- 🌐 **شغّال فى كل مكان** — Gmail، ChatGPT، تويتر، Google Docs، أى text field
- 🎨 **واجهة popup نضيفة** — اكتب أو الصق نص جوّه الإكستنشن نفسها

### إزاى تنزّلها

1. حمّل أو اعمل clone للريبو ده
2. افتح كروم وروح على `chrome://extensions`
3. فعّل **Developer mode** من أعلى يمين
4. اضغط **Load unpacked** واختار فولدر `keyflip`
5. ثبّت الأيقونة فى الـ toolbar (اختيارى)

### إزاى تستخدمها

**الطريقة الأولى — اختصار الكيبورد:**
حدد النص → اضغط `⌘+Shift+K` (ماك) أو `Ctrl+Shift+K` (ويندوز)

**الطريقة التانية — كليك يمين:**
حدد النص → كليك يمين → **"⌨ Flip text"**

**الطريقة التالتة — من الـ popup:**
اضغط على أيقونة KeyFlip → الصق النص → اضغط **Flip Text**

### للمساهمة

أى pull request مرحّب بيه. أفكار ممكن تشتغل عليها:
- إضافة لغات تانية (عبرى، روسى، فرنسى AZERTY)
- اكتشاف ذكى لكل كلمة على حدة فى الفقرات المختلطة
- تاريخ التحويلات الأخيرة
- ترجمة الواجهة للعربى

</div>

---

<div align="center">

Made with ☕ and a lot of mistyped Arabic.

If KeyFlip saved you 5 retypes, [star this repo](../../stargazers) ⭐

</div>
