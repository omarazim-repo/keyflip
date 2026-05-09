# KeyFlip Privacy Policy

**Last updated:** May 4, 2026

## Short version

KeyFlip does not collect, store, transmit, or share any user data. Everything happens locally in your browser. No servers, no analytics, no tracking.

## What KeyFlip does

KeyFlip reads text you have **explicitly selected** in a web page (or typed into the extension's popup) when you trigger one of the following actions:

- Pressing the keyboard shortcut (`⌘+Shift+K` / `Ctrl+Shift+K`)
- Clicking the right-click "Flip text" menu item
- Pressing the "Flip Text" button in the popup

The selected text is converted character-by-character using a static lookup table built into the extension code, and then either:
- Replaced inline in the page (replacing your selection), or
- Copied to your clipboard (fallback when inline replacement is not possible)

## What KeyFlip does NOT do

- ❌ Read or monitor text you have not explicitly selected
- ❌ Send any text or metadata to any server
- ❌ Use third-party analytics (no Google Analytics, Mixpanel, Sentry, etc.)
- ❌ Track which sites you visit
- ❌ Store your text history (the in-memory undo state lives only until the page is reloaded or another flip happens)
- ❌ Read cookies, browser history, bookmarks, or saved passwords
- ❌ Use AI APIs or any external service

## Permissions explained

KeyFlip requests these Chrome permissions and uses them as follows:

| Permission | Why |
|---|---|
| `activeTab` | To access the currently focused tab when you trigger the shortcut |
| `scripting` | To inject the content script on demand if the page was open before installation |
| `contextMenus` | To add the "Flip text" and "Undo" right-click menu items |
| `storage` | Reserved for future user preferences. Not currently used. |
| `host_permissions: <all_urls>` | The extension needs to work on any page where you might type — Gmail, ChatGPT, Twitter, etc. It does **not** read content automatically; it only acts on text you explicitly select and trigger a flip on. |

## Data retention

None. Once you flip text, the original/converted pair is held in memory only to support the **single-step undo** feature, and is discarded when:
- You perform another flip
- You navigate away or reload the page
- You undo the flip

## Children

KeyFlip is a developer utility and not directed at children under 13.

## Contact

If you have questions or concerns about this privacy policy, please open an issue at the project's GitHub repository.

## Changes

If this policy ever changes, the update will be committed to the repository and the "Last updated" date above will be revised. There is no mechanism to silently change behavior — the entire source code is open and auditable.
