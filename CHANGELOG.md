# Changelog

All notable changes to KeyFlip will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.3.0] – 2026-05-04

### Added
- Right-click context menu integration on selected text
- Undo support — `⌘+Shift+U` / `Ctrl+Shift+U` reverts the last flip
- Right-click "Undo last KeyFlip" option in editable fields
- `contextMenus` permission

### Changed
- Reorganized project into `src/` directory for cleaner structure
- Updated manifest paths to reflect new structure

## [1.2.0] – 2026-05-04

### Added
- Right-click context menu support

## [1.1.0] – 2026-05-04

### Changed
- Migrated from in-page keyboard listener to `chrome.commands` API
- Default shortcut changed to `⌘+Shift+K` / `Ctrl+Shift+K` (configurable in `chrome://extensions/shortcuts`)
- Background service worker now auto-injects content script if missing

### Fixed
- Mac: previous `Alt+C` shortcut produced `ç` instead of triggering the flip
- Cross-tab compatibility: extension now works on tabs that were already open before installation

## [1.0.0] – 2026-05-04

### Added
- Initial release
- Arabic ↔ English keyboard layout flipping
- Auto-detection of conversion direction
- Toolbar popup with manual input
- Live preview while typing
- Toast notifications on flip
- Support for `<input>`, `<textarea>`, and `contenteditable` elements

[1.3.0]: ../../releases/tag/v1.3.0
[1.2.0]: ../../releases/tag/v1.2.0
[1.1.0]: ../../releases/tag/v1.1.0
[1.0.0]: ../../releases/tag/v1.0.0
