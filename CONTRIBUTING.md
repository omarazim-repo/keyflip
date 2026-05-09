# Contributing to KeyFlip

Thanks for thinking about contributing! This is a small extension and contributions of any size are welcome — typo fixes, bug reports, feature ideas, code.

## Quick start

1. Fork the repo
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR-USERNAME/keyflip.git
   cd keyflip
   ```
3. Load the extension locally:
   - Open `chrome://extensions`
   - Enable **Developer mode**
   - Click **Load unpacked** → select the `keyflip` folder
4. Make your changes in `src/`
5. Click the **refresh icon** on the KeyFlip card in `chrome://extensions` to reload after each change
6. Test on a real page (Gmail, ChatGPT, Twitter — wherever)

## Code style

- **No build step.** Pure vanilla JS. Don't add bundlers or transpilers.
- **No dependencies** at runtime. Keep the extension small and auditable.
- **Manifest V3 only.** No V2 patterns.
- **Unicode-safe strings.** When adding to the keymap, use `\uXXXX` escapes for non-ASCII characters — direct pasting can corrupt characters depending on the editor.

## What I'm looking for

### Good first contributions
- Adding new keyboard layouts (see `src/content.js` keymap section)
- Fixing characters in the existing Arabic mapping
- Improving the popup UI
- Translating the popup to other languages

### Bigger contributions (open an issue first)
- Conversion history / undo stack with multiple steps
- Per-word smart detection in mixed-language text
- Statistics / settings page
- Cross-browser support (Firefox, Edge)

## Pull request checklist

- [ ] Code works in `chrome://extensions` after a refresh
- [ ] Tested in at least one input field, one textarea, and one contenteditable (e.g. Twitter compose box, Gmail body, Google Docs)
- [ ] No new dependencies added
- [ ] CHANGELOG.md updated under "Unreleased" (if user-visible change)
- [ ] PR description explains *why*, not just *what*

## Reporting bugs

Open an [issue](../../issues/new/choose) with:
- Chrome version (`chrome://version`)
- OS
- Steps to reproduce
- What you expected vs what happened
- Screenshot or short screen recording if visual

## Code of conduct

Be kind. Assume good faith. The goal is a useful tool, not winning arguments.
