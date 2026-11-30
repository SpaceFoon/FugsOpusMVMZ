//=================================================================
// Fugahagen's OGG Opus Loop Tags for RPG Maker MV and MZ
// FugsOpusMV-MZ.js version 1.1.0
//=================================================================
/*:
 * @target MV MZ
 * @plugindesc v1.1.0 OGG Opus loop-tag support for RPG Maker MV and MZ
 * @author Fugahagen
 *
 * @help
 * ========================================================================
 * Full Description
 * ========================================================================
 * RPG Maker does not read loop tags from OGG Opus audio. This plugin lets
 * your game's own loop-tag reader run first, then reads the Opus headers
 * (sample rate and LOOPSTART / LOOPLENGTH comments).
 *
 * It adds to the engine at runtime and uses the rpg_core.js (MV) or
 * rmmz_core.js (MZ) already in your project. No engine files are included
 * or need editing.
 *
 * *Note: Opus files still won't preview with looping in the editor, but
 * they will play and loop in game.
 *
 * =======================================================
 * License: MIT
 * =======================================================
 * Copyright (c) 2026 SpaceFoon
 * See the LICENSE file. https://opensource.org/license/mit
 *
 * =======================================================
 * Credits
 * =======================================================
 * Credit "Fugahagen" in your game if you feel like it.
 */
(function () {
  // An Ogg page starts with a 27 byte header and a table of segment sizes.
  const PAGE_HEADER_SIZE = 27;

  function hasText(bytes, offset, text) {
    for (let i = 0; i < text.length; i++) {
      if (bytes[offset + i] !== text.charCodeAt(i)) return false;
    }
    return true;
  }

  // Returns the packets (or the part of a packet) held by the page at
  // pageStart, plus where the next page begins.
  function readPage(bytes, pageStart) {
    const segmentCount = bytes[pageStart + PAGE_HEADER_SIZE - 1];
    const tableStart = pageStart + PAGE_HEADER_SIZE;
    const packets = [];
    let start = tableStart + segmentCount;
    let length = 0;
    for (let i = 0; i < segmentCount; i++) {
      const segment = bytes[tableStart + i];
      length += segment;
      // A segment shorter than 255 bytes ends a packet.
      if (segment < 255 || i === segmentCount - 1) {
        packets.push({ start: start, length: length });
        start += length;
        length = 0;
      }
    }
    return { packets: packets, end: start };
  }

  // source is what the engine's own _readMetaData expects:
  // a Uint8Array in MV, a DataView in MZ.
  function readOpusHeaders(audio, bytes, source) {
    let pageStart = 0;
    while (pageStart + PAGE_HEADER_SIZE <= bytes.length && hasText(bytes, pageStart, "OggS")) {
      const page = readPage(bytes, pageStart);
      // Wait until the whole page and the data after it have arrived.
      if (page.end + PAGE_HEADER_SIZE > bytes.length) return;
      let foundHeader = false;
      page.packets.forEach(function (packet) {
        if (packet.length >= 16 && hasText(bytes, packet.start, "OpusHead")) {
          foundHeader = true;
          if (!audio._sampleRate) {
            // Original input sample rate: 4 bytes, little endian.
            const at = packet.start + 12;
            audio._sampleRate =
              (bytes[at] | (bytes[at + 1] << 8) | (bytes[at + 2] << 16) | (bytes[at + 3] << 24)) >>> 0;
          }
        } else if (packet.length >= 8 && hasText(bytes, packet.start, "OpusTags")) {
          foundHeader = true;
          audio._readMetaData(source, packet.start, packet.length);
        }
      });
      // The headers come first; stop at the first page without one.
      if (!foundHeader) return;
      pageStart = page.end;
    }
  }

  if (WebAudio.prototype._readOgg) {
    // MV
    const engineReadOgg = WebAudio.prototype._readOgg;
    WebAudio.prototype._readOgg = function (array) {
      engineReadOgg.apply(this, arguments);
      readOpusHeaders(this, array, array);
    };
  } else if (WebAudio.prototype._readLoopComments) {
    // MZ
    const engineReadLoopComments = WebAudio.prototype._readLoopComments;
    WebAudio.prototype._readLoopComments = function (arrayBuffer) {
      engineReadLoopComments.apply(this, arguments);
      readOpusHeaders(this, new Uint8Array(arrayBuffer), new DataView(arrayBuffer));
    };
  }
})();
