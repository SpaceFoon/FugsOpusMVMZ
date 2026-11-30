//=================================================================
//Fugahagens Opus MV/MZ Loop Tag Compatibility.
// FugsOpusMV-MZ.js version 1.0.0
//For use with RPG Maker MV 1.63 and MZ
//=================================================================
//"use strict"
/*:
 * @target MV MZ
 * @plugindesc v1.0.0 OGG Opus loop-tag compatibility for RPG Maker MV and MZ
 * @author Fugahagen
 *
 * ========================================================================
 * Full Description
 * ========================================================================
 * RPG Maker MV doesn't know how to read loop data from the newer OPUS
 * standard of OGG audio files. This plugin overwrites WebAudio._readOgg for
 * MV and WebAudio.prototype._readLoopComments for MZ to find the loop tags
 * and sample rate.
 *
 * *Note: Opus files still won't preview in the editor but
 * at least they will play and loop in game now!
 * =======================================================
 * Credits
 * =======================================================
 * Credit "Fugahagen" in your game if you feel like it.
 *
 * =======================================================
 * License: The MIT License
 * =======================================================
 * Copyright (c) 2026 SpaceFoon (SpaceFoon's own changes only)
 * See the LICENSE and NOTICE.md files. https://opensource.org/license/mit
 *
 * =======================================================
 * Third-party code
 * =======================================================
 * MZ part: adapted from the RPG Maker MZ core script (rmmz_core.js),
 * KADOKAWA / Gotcha Gotcha Games. MIT does not cover that code. Whether it may
 * be redistributed this way is unclear; see NOTICE.md.
 *
 * MV part: adapted from RPG Maker MV CoreScript, under this notice:
 *
 * MIT License
 * Copyright (c) 2015 KADOKAWA CORPORATION./YOJI OJIMA
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(function () {
  if (WebAudio.prototype._readOgg) {
    // If MV
    WebAudio.prototype._readOgg = function (array) {
      var index = 0;
      while (index < array.length) {
        if (this._readFourCharacters(array, index) === "OggS") {
          index += 26;
          var vorbisHeaderFound = false;
          var numSegments = array[index++];
          var segments = [];
          for (var i = 0; i < numSegments; i++) {
            segments.push(array[index++]);
          }
          for (i = 0; i < numSegments; i++) {
            if (this._readFourCharacters(array, index + 1) === "vorb") {
              var headerType = array[index];
              if (headerType === 1) {
                this._sampleRate = this._readLittleEndian(array, index + 12);
              }
              if (headerType === 3) {
                this._readMetaData(array, index, segments[i]);
              }
              vorbisHeaderFound = true;
            } else if (this._readFourCharacters(array, index) === "Opus") {
              var headerType = array[index];
              if (headerType === 79) {
                if (this._sampleRate === 0) {
                  this._sampleRate = this._readLittleEndian(array, index + 12);
                }
                this._readMetaData(array, index, segments[i]);
              }
              vorbisHeaderFound = true;
            }
            index += segments[i];
          }
          if (!vorbisHeaderFound) {
            break;
          }
        } else {
          break;
        }
      }
    };
  } else if (WebAudio.prototype._readLoopComments) {
    WebAudio.prototype._readLoopComments = function (arrayBuffer) {
      const view = new DataView(arrayBuffer);
      let index = 0;
      while (index < view.byteLength - 30) {
        if (this._readFourCharacters(view, index) !== "OggS") {
          break;
        }
        index += 26;
        const numSegments = view.getUint8(index++);
        const segments = [];
        for (let i = 0; i < numSegments; i++) {
          segments.push(view.getUint8(index++));
        }
        const packets = [];
        while (segments.length > 0) {
          let packetSize = 0;
          while (segments[0] === 255) {
            packetSize += segments.shift();
          }
          if (segments.length > 0) {
            packetSize += segments.shift();
          }
          packets.push(packetSize);
        }
        let vorbisHeaderFound = false;
        for (const size of packets) {
          if (this._readFourCharacters(view, index) === "Opus") {
            const headerType = view.getUint8(index);
            if (headerType === 79) {
              if (this._sampleRate === 0) {
                this._sampleRate = view.getUint32(index + 12, true);
              }
            }
            this._readMetaData(view, index, size);

            vorbisHeaderFound = true;
          } else if (this._readFourCharacters(view, index + 1) === "vorb") {
            const headerType = view.getUint8(index);
            if (headerType === 1) {
              this._sampleRate = view.getUint32(index + 12, true);
            } else if (headerType === 3) {
              this._readMetaData(view, index, size);
            }
            vorbisHeaderFound = true;
          }
          index += size;
        }
        if (!vorbisHeaderFound) {
          break;
        }
      }
    };
  }
})();
