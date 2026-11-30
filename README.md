# Fugs OGG Opus Loop Tags (MV/MZ)

Read OGG Opus loop metadata in RPG Maker MV and MZ so loop-tagged audio can loop during gameplay.

| | |
|---|---|
| **Version** | 1.0.0 |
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

## License and credit

MIT for SpaceFoon's own changes: see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md). The MV code is adapted from RPG Maker MV CoreScript (MIT, Copyright (c) 2015 KADOKAWA CORPORATION./YOJI OJIMA). The MZ code is adapted from the RPG Maker MZ core script, which MIT does not cover; permission to redistribute it this way is unclear. Credit Fugahagen if you wish.
