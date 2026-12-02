# Fugs OGG Opus Loop Tags (MV/MZ)

Read OGG Opus loop metadata in RPG Maker MV and MZ so loop-tagged audio can loop during gameplay.

| | |
|---|---|
| **Version** | 1.1.0 |
| **Engines** | RPG Maker MV 1.6.3+ and MZ |
| **Plugin file** | `FugsOpusMV-MZ.js` |
| **License** | MIT ([LICENSE](LICENSE)) |

## Download

- [GitHub Releases](https://github.com/SpaceFoon/FugsOpusMVMZ/releases) — versioned install ZIPs will appear here.
- [Plugin source](https://github.com/SpaceFoon/FugsOpusMVMZ/blob/main/FugsOpusMV-MZ.js)
- [Repository](https://github.com/SpaceFoon/FugsOpusMVMZ)
- [Itch.io page](https://spacefoon.itch.io/fugs-ogg-opus-loop-tag-support-for-rmmv)

## Install

1. Copy `FugsOpusMV-MZ.js` into your game's `js/plugins/` folder.
2. Enable **FugsOpusMV-MZ** in Plugin Manager.
3. Use OGG files encoded with Opus that contain loop metadata. This plugin has no parameters.

## Editor preview notes

- In MV, Opus files do not preview in the editor; they can loop during gameplay.
- In MZ, Opus files may play in the editor without honoring loop metadata; check looping in gameplay.

## Support development

This plugin is open source. If it saves you time, you can support ongoing work through [GitHub Sponsors](https://github.com/sponsors/SpaceFoon).

One-time and monthly support also works through [Ko-fi](https://ko-fi.com/spacefoon).

Monthly members can also join on [Patreon](https://www.patreon.com/SpaceFoon) to vote on upcoming plugin work and get early builds, depending on tier.

## License and credit

MIT. See [LICENSE](LICENSE). The plugin contains no RPG Maker code: it wraps the loop-tag reader in your project's own `rpg_core.js` (MV) or `rmmz_core.js` (MZ) and calls that engine's metadata reader. Credit Fugahagen if you wish.
