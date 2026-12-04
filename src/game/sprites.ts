import sheetIdleWalkRun from '../assets/images/sprite_idle_walk_run_1796416206815.jpg';
import sheetCrouchLowSlide from '../assets/images/sprite_crouch_low_slide_1796416206156.jpg';
import sheetParryDodgeShove from '../assets/images/sprite_parry_dodge_shove_1796416207412.jpg';
import sheetHeavyHighCombo from '../assets/images/sprite_heavy_high_combo_1796416207203.jpg';
import sheetJumpHitKo from '../assets/images/sprite_jump_hit_ko_1796416210380.jpg';
import sheetFinisherVictory from '../assets/images/sprite_finisher_victory_1796416209573.jpg';
import sheetPlayerThrustBlocks from '../assets/images/sprite_player_thrust_blocks_1796416616690.jpg';

import atlasPlayerLocomotion from '../assets/images/atlas_player_locomotion_24_1796417349225.jpg';
import atlasPlayerSlashes from '../assets/images/atlas_player_slashes_24_1796417348760.jpg';
import atlasPlayerBlocksHighLow from '../assets/images/atlas_player_blocks_high_low_1796417348733.jpg';
import atlasPlayerMidblockThrust from '../assets/images/atlas_player_midblock_thrust_1796417354905.jpg';

import rivalPortraitUrlRaw from '../assets/images/rival_diabolic_portrait_1796416615613.jpg';
import rivalIdleWalkRun from '../assets/images/rival_idle_walk_run_1796416617773.jpg';
import rivalAttacksCombo from '../assets/images/rival_attacks_combo_1796416618479.jpg';
import rivalBlocksDodge from '../assets/images/rival_three_blocks_dodge_1796416618621.jpg';
import rivalJumpHitKo from '../assets/images/rival_jump_hit_ko_1796416620153.jpg';
import atlasRivalSlashesBlocks from '../assets/images/atlas_rival_slashes_blocks_1796417352528.jpg';
import atlasRivalLocomotionLow from '../assets/images/atlas_rival_locomotion_low_1796417355015.jpg';

import vfxSlashesAnime from '../assets/images/vfx_slashes_anime_24_1796417608833.jpg';
import vfxParryClash from '../assets/images/vfx_parry_clash_24_1796417609513.jpg';
import vfxDustBlood from '../assets/images/vfx_dust_blood_24_1796417610940.jpg';
import vfxSparksShockwave from '../assets/images/vfx_sparks_shockwave_24_1796417611871.jpg';

import barbarianPortraitRaw from '../assets/images/barbarian_portrait_1796423103203.jpg';
import atlasBarbarianLocomotion from '../assets/images/atlas_barbarian_locomotion_24_1796423103538.jpg';
import atlasBarbarianSlashes from '../assets/images/atlas_barbarian_slashes_24_1796423105411.jpg';
import atlasBarbarianThrustHighLow from '../assets/images/atlas_barbarian_thrust_high_low_24_1796423107422.jpg';
import atlasBarbarianBlocksDodge from '../assets/images/atlas_barbarian_blocks_dodge_24_1796423107344.jpg';
import atlasBarbarianJumpHitKo from '../assets/images/atlas_barbarian_jump_hit_ko_24_1796423107680.jpg';

import princessPortraitRaw from '../assets/images/princess_portrait_1796423356326.jpg';
import atlasPrincessLocomotion from '../assets/images/atlas_princess_locomotion_24_1796423357906.jpg';
import atlasPrincessSlashes from '../assets/images/atlas_princess_slashes_24_1796423358442.jpg';
import atlasPrincessThrustHighLow from '../assets/images/atlas_princess_thrust_high_low_24_1796423358412.jpg';
import atlasPrincessBlocksDodge from '../assets/images/atlas_princess_blocks_dodge_24_1796423359222.jpg';
import atlasPrincessJumpHitKo from '../assets/images/atlas_princess_jump_hit_ko_24_1796423359497.jpg';

import type { CharacterId, Fighter, Particle } from './types';

export type SheetKey =
  | 'playerIdleWalkRun'
  | 'playerCrouchLowSlide'
  | 'playerParryDodgeShove'
  | 'playerHeavyHighCombo'
  | 'playerJumpHitKo'
  | 'playerFinisherVictory'
  | 'playerThrustBlocks'
  | 'atlasPlayerLocomotion'
  | 'atlasPlayerSlashes'
  | 'atlasPlayerBlocksHighLow'
  | 'atlasPlayerMidblockThrust'
  | 'rivalIdleWalkRun'
  | 'rivalAttacksCombo'
  | 'rivalBlocksDodge'
  | 'rivalJumpHitKo'
  | 'atlasRivalSlashesBlocks'
  | 'atlasRivalLocomotionLow'
  | 'vfxSlashesAnime'
  | 'vfxParryClash'
  | 'vfxDustBlood'
  | 'vfxSparksShockwave'
  | 'barbarianLocomotion'
  | 'barbarianSlashes'
  | 'barbarianThrustHighLow'
  | 'barbarianBlocksDodge'
  | 'barbarianJumpHitKo'
  | 'princessLocomotion'
  | 'princessSlashes'
  | 'princessThrustHighLow'
  | 'princessBlocksDodge'
  | 'princessJumpHitKo';

interface SheetConfig {
  url: string;
  bgMode: 'white' | 'black';
  anchorMode: 'feet' | 'center';
}

const SHEET_CONFIGS: Record<SheetKey, SheetConfig> = {
  playerIdleWalkRun: { url: sheetIdleWalkRun, bgMode: 'white', anchorMode: 'feet' },
  playerCrouchLowSlide: { url: sheetCrouchLowSlide, bgMode: 'white', anchorMode: 'feet' },
  playerParryDodgeShove: { url: sheetParryDodgeShove, bgMode: 'white', anchorMode: 'feet' },
  playerHeavyHighCombo: { url: sheetHeavyHighCombo, bgMode: 'white', anchorMode: 'feet' },
  playerJumpHitKo: { url: sheetJumpHitKo, bgMode: 'white', anchorMode: 'feet' },
  playerFinisherVictory: { url: sheetFinisherVictory, bgMode: 'white', anchorMode: 'feet' },
  playerThrustBlocks: { url: sheetPlayerThrustBlocks, bgMode: 'white', anchorMode: 'feet' },
  atlasPlayerLocomotion: { url: atlasPlayerLocomotion, bgMode: 'white', anchorMode: 'feet' },
  atlasPlayerSlashes: { url: atlasPlayerSlashes, bgMode: 'white', anchorMode: 'feet' },
  atlasPlayerBlocksHighLow: { url: atlasPlayerBlocksHighLow, bgMode: 'white', anchorMode: 'feet' },
  atlasPlayerMidblockThrust: { url: atlasPlayerMidblockThrust, bgMode: 'white', anchorMode: 'feet' },
  rivalIdleWalkRun: { url: rivalIdleWalkRun, bgMode: 'white', anchorMode: 'feet' },
  rivalAttacksCombo: { url: rivalAttacksCombo, bgMode: 'white', anchorMode: 'feet' },
  rivalBlocksDodge: { url: rivalBlocksDodge, bgMode: 'white', anchorMode: 'feet' },
  rivalJumpHitKo: { url: rivalJumpHitKo, bgMode: 'white', anchorMode: 'feet' },
  atlasRivalSlashesBlocks: { url: atlasRivalSlashesBlocks, bgMode: 'white', anchorMode: 'feet' },
  atlasRivalLocomotionLow: { url: atlasRivalLocomotionLow, bgMode: 'white', anchorMode: 'feet' },
  vfxSlashesAnime: { url: vfxSlashesAnime, bgMode: 'black', anchorMode: 'center' },
  vfxParryClash: { url: vfxParryClash, bgMode: 'black', anchorMode: 'center' },
  vfxDustBlood: { url: vfxDustBlood, bgMode: 'white', anchorMode: 'center' },
  vfxSparksShockwave: { url: vfxSparksShockwave, bgMode: 'black', anchorMode: 'center' },
  barbarianLocomotion: { url: atlasBarbarianLocomotion, bgMode: 'white', anchorMode: 'feet' },
  barbarianSlashes: { url: atlasBarbarianSlashes, bgMode: 'white', anchorMode: 'feet' },
  barbarianThrustHighLow: { url: atlasBarbarianThrustHighLow, bgMode: 'white', anchorMode: 'feet' },
  barbarianBlocksDodge: { url: atlasBarbarianBlocksDodge, bgMode: 'white', anchorMode: 'feet' },
  barbarianJumpHitKo: { url: atlasBarbarianJumpHitKo, bgMode: 'white', anchorMode: 'feet' },
  princessLocomotion: { url: atlasPrincessLocomotion, bgMode: 'white', anchorMode: 'feet' },
  princessSlashes: { url: atlasPrincessSlashes, bgMode: 'white', anchorMode: 'feet' },
  princessThrustHighLow: { url: atlasPrincessThrustHighLow, bgMode: 'white', anchorMode: 'feet' },
  princessBlocksDodge: { url: atlasPrincessBlocksDodge, bgMode: 'white', anchorMode: 'feet' },
  princessJumpHitKo: { url: atlasPrincessJumpHitKo, bgMode: 'white', anchorMode: 'feet' },
};

export interface SpriteFrame {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  anchorX: number;
  anchorY: number;
}

export interface SpriteBank {
  ready: boolean;
  sheets: Partial<Record<SheetKey, SpriteFrame[]>>;
  rivalPortraitDataUrl: string | null;
  barbarianPortraitDataUrl: string | null;
  princessPortraitDataUrl: string | null;
}

const bank: SpriteBank = {
  ready: false,
  sheets: {},
  rivalPortraitDataUrl: null,
  barbarianPortraitDataUrl: null,
  princessPortraitDataUrl: null,
};

let loadPromise: Promise<void> | null = null;

function isOuterBgPixel(r: number, g: number, b: number, a: number): boolean {
  if (a < 24) return true;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return min > 210 && max - min < 32;
}

function isPureHoleBgPixel(r: number, g: number, b: number, a: number): boolean {
  if (a < 24) return true;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return min > 234 && max - min < 18;
}

/**
 * High-precision alpha extractor:
 * 1) Border flood-fill removes outer white backdrop while preserving interior highlights.
 * 2) Interior enclosed-gap detector removes trapped white pockets (>= 22px) between legs, arms, cape, and horns.
 * 3) 2-pixel distance-based de-fringing un-blends #FFFFFF from anti-aliased outlines for razor-sharp edges.
 */
function extractCleanAlphaFrame(
  srcCtx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  anchorMode: 'feet' | 'center' = 'feet'
): SpriteFrame {
  const imgData = srcCtx.getImageData(sx, sy, sw, sh);
  const data = imgData.data;
  const total = sw * sh;
  const bgMask = new Uint8Array(total);
  const queue = new Int32Array(total);
  let qHead = 0;
  let qTail = 0;

  const pushOuter = (x: number, y: number) => {
    if (x < 0 || x >= sw || y < 0 || y >= sh) return;
    const idx = y * sw + x;
    if (bgMask[idx]) return;
    const off = idx * 4;
    if (isOuterBgPixel(data[off], data[off + 1], data[off + 2], data[off + 3])) {
      bgMask[idx] = 1;
      queue[qTail++] = idx;
    }
  };

  for (let x = 0; x < sw; x++) {
    pushOuter(x, 0);
    pushOuter(x, sh - 1);
  }
  for (let y = 0; y < sh; y++) {
    pushOuter(0, y);
    pushOuter(sw - 1, y);
  }

  while (qHead < qTail) {
    const idx = queue[qHead++];
    const x = idx % sw;
    const y = (idx - x) / sw;
    data[idx * 4 + 3] = 0;
    if (x > 0) pushOuter(x - 1, y);
    if (x + 1 < sw) pushOuter(x + 1, y);
    if (y > 0) pushOuter(x, y - 1);
    if (y + 1 < sh) pushOuter(x, y + 1);
  }

  // Pass 2: Detect trapped interior white pockets (e.g. gaps between legs, arms, cape, horns)
  const holeVisited = new Uint8Array(total);
  const compIndices = new Int32Array(total);
  for (let start = 0; start < total; start++) {
    if (bgMask[start] || holeVisited[start]) continue;
    const sOff = start * 4;
    if (!isPureHoleBgPixel(data[sOff], data[sOff + 1], data[sOff + 2], data[sOff + 3])) {
      continue;
    }

    let cLen = 0;
    let cHead = 0;
    holeVisited[start] = 1;
    compIndices[cLen++] = start;

    while (cHead < cLen) {
      const idx = compIndices[cHead++];
      const x = idx % sw;
      const y = (idx - x) / sw;

      const tryNeighbor = (nIdx: number) => {
        if (bgMask[nIdx] || holeVisited[nIdx]) return;
        const nOff = nIdx * 4;
        if (isPureHoleBgPixel(data[nOff], data[nOff + 1], data[nOff + 2], data[nOff + 3])) {
          holeVisited[nIdx] = 1;
          compIndices[cLen++] = nIdx;
        }
      };

      if (x > 0) tryNeighbor(idx - 1);
      if (x + 1 < sw) tryNeighbor(idx + 1);
      if (y > 0) tryNeighbor(idx - sw);
      if (y + 1 < sh) tryNeighbor(idx + sw);
    }

    // Connected white pockets >= 22 pixels are enclosed background gaps, not eye highlights
    if (cLen >= 22) {
      for (let i = 0; i < cLen; i++) {
        const idx = compIndices[i];
        bgMask[idx] = 1;
        data[idx * 4 + 3] = 0;
      }
    }
  }

  // Pass 3: 2-pixel edge distance map for white-halo decontamination & smooth alpha feathering
  const edgeDist = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    if (bgMask[i]) {
      edgeDist[i] = 0;
    } else {
      const x = i % sw;
      const y = (i - x) / sw;
      const d1 =
        (x > 0 && bgMask[i - 1]) ||
        (x + 1 < sw && bgMask[i + 1]) ||
        (y > 0 && bgMask[i - sw]) ||
        (y + 1 < sh && bgMask[i + sw]);
      edgeDist[i] = d1 ? 1 : 99;
    }
  }

  for (let i = 0; i < total; i++) {
    if (edgeDist[i] !== 99) continue;
    const x = i % sw;
    const y = (i - x) / sw;
    if (
      (x > 0 && edgeDist[i - 1] === 1) ||
      (x + 1 < sw && edgeDist[i + 1] === 1) ||
      (y > 0 && edgeDist[i - sw] === 1) ||
      (y + 1 < sh && edgeDist[i + sw] === 1)
    ) {
      edgeDist[i] = 2;
    }
  }

  let minX = sw;
  let minY = sh;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const idx = y * sw + x;
      const off = idx * 4;
      if (bgMask[idx] || data[off + 3] === 0) continue;

      const d = edgeDist[idx];
      if (d <= 2) {
        const r = data[off];
        const g = data[off + 1];
        const b = data[off + 2];
        const lum = (r + g + b) / 3;
        const sat = Math.max(r, g, b) - Math.min(r, g, b);

        // Un-blend white halo pixels near outline
        if (lum > 135 && sat < 42) {
          const threshold = d === 1 ? 232 : 244;
          const span = d === 1 ? 105 : 70;
          const aNorm = Math.max(0, Math.min(1, (threshold - lum) / span));
          if (aNorm <= 0.04) {
            data[off + 3] = 0;
          } else {
            data[off + 3] = Math.round(aNorm * 255);
            // Color decontamination against #FFFFFF background
            const inv = 1 - aNorm;
            data[off] = Math.max(0, Math.min(255, Math.round((r - 255 * inv) / aNorm)));
            data[off + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * inv) / aNorm)));
            data[off + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * inv) / aNorm)));
          }
        }
      }

      if (data[off + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    minX = 0;
    minY = 0;
    maxX = sw - 1;
    maxY = sh - 1;
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const canvas = document.createElement('canvas');
  canvas.width = cropW;
  canvas.height = cropH;
  const ctx = canvas.getContext('2d')!;
  const out = ctx.createImageData(cropW, cropH);

  let sumX = 0;
  let countBottom = 0;
  const bottomBandTop = Math.max(minY, maxY - Math.round(cropH * 0.12));

  for (let cy = 0; cy < cropH; cy++) {
    const syLocal = minY + cy;
    for (let cx = 0; cx < cropW; cx++) {
      const sxLocal = minX + cx;
      const srcOff = (syLocal * sw + sxLocal) * 4;
      const dstOff = (cy * cropW + cx) * 4;

      const a = data[srcOff + 3];
      out.data[dstOff] = data[srcOff];
      out.data[dstOff + 1] = data[srcOff + 1];
      out.data[dstOff + 2] = data[srcOff + 2];
      out.data[dstOff + 3] = a;

      if (a > 40 && syLocal >= bottomBandTop) {
        sumX += cx;
        countBottom += 1;
      }
    }
  }

  ctx.putImageData(out, 0, 0);

  return {
    canvas,
    width: cropW,
    height: cropH,
    anchorX:
      anchorMode === 'center'
        ? cropW * 0.5
        : countBottom > 0
          ? sumX / countBottom
          : cropW * 0.5,
    anchorY: anchorMode === 'center' ? cropH * 0.5 : cropH,
  };
}

/**
 * Luminous VFX alpha extractor for pitch-black (#000000) sprite atlases:
 * Computes smooth alpha from peak RGB brightness above black noise floor and
 * un-premultiplies color against #000000 so white-hot cores and vivid energy rims stay pure.
 */
function extractLuminousVfxFrame(
  srcCtx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  sw: number,
  sh: number
): SpriteFrame {
  const imgData = srcCtx.getImageData(sx, sy, sw, sh);
  const data = imgData.data;

  let minX = sw;
  let minY = sh;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const off = (y * sw + x) * 4;
      const r = data[off];
      const g = data[off + 1];
      const b = data[off + 2];
      const peak = Math.max(r, g, b);

      if (peak <= 16) {
        data[off] = 0;
        data[off + 1] = 0;
        data[off + 2] = 0;
        data[off + 3] = 0;
        continue;
      }

      const aNorm = Math.min(1, Math.pow((peak - 16) / 180, 0.82));
      const inv = 1 / Math.max(0.18, aNorm);
      data[off] = Math.min(255, Math.round(r * inv));
      data[off + 1] = Math.min(255, Math.round(g * inv));
      data[off + 2] = Math.min(255, Math.round(b * inv));
      data[off + 3] = Math.round(aNorm * 255);

      if (data[off + 3] > 18) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    const empty = document.createElement('canvas');
    empty.width = 2;
    empty.height = 2;
    return { canvas: empty, width: 2, height: 2, anchorX: 1, anchorY: 1 };
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const canvas = document.createElement('canvas');
  canvas.width = cropW;
  canvas.height = cropH;
  const ctx = canvas.getContext('2d')!;
  const out = ctx.createImageData(cropW, cropH);

  for (let cy = 0; cy < cropH; cy++) {
    const syLocal = minY + cy;
    for (let cx = 0; cx < cropW; cx++) {
      const sxLocal = minX + cx;
      const srcOff = (syLocal * sw + sxLocal) * 4;
      const dstOff = (cy * cropW + cx) * 4;
      out.data[dstOff] = data[srcOff];
      out.data[dstOff + 1] = data[srcOff + 1];
      out.data[dstOff + 2] = data[srcOff + 2];
      out.data[dstOff + 3] = data[srcOff + 3];
    }
  }

  ctx.putImageData(out, 0, 0);
  return {
    canvas,
    width: cropW,
    height: cropH,
    anchorX: cropW * 0.5,
    anchorY: cropH * 0.5,
  };
}

/**
 * Finds exact whitespace or pitch-black gutters around grid dividers so extended effects/blades are never clipped.
 */
function findGridBoundaries(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cols: number,
  rows: number,
  bgMode: 'white' | 'black'
): { colBounds: number[]; rowBounds: number[] } {
  const full = ctx.getImageData(0, 0, width, height).data;
  const isBg = (off: number) =>
    bgMode === 'black'
      ? full[off] < 24 && full[off + 1] < 24 && full[off + 2] < 24
      : full[off] > 232 && full[off + 1] > 232 && full[off + 2] > 232;

  const colBounds = [0];
  for (let c = 1; c < cols; c++) {
    const approx = Math.round((c * width) / cols);
    const searchRadius = Math.round(width * 0.032);
    let bestX = approx;
    let bestScore = -1;
    for (let x = Math.max(1, approx - searchRadius); x <= Math.min(width - 2, approx + searchRadius); x++) {
      let bgCount = 0;
      for (let y = 0; y < height; y += 2) {
        if (isBg((y * width + x) * 4)) {
          bgCount += 1;
        }
      }
      if (bgCount > bestScore) {
        bestScore = bgCount;
        bestX = x;
      }
    }
    colBounds.push(bestX);
  }
  colBounds.push(width);

  const rowBounds = [0];
  for (let r = 1; r < rows; r++) {
    const approx = Math.round((r * height) / rows);
    const searchRadius = Math.round(height * 0.032);
    let bestY = approx;
    let bestScore = -1;
    for (let y = Math.max(1, approx - searchRadius); y <= Math.min(height - 2, approx + searchRadius); y++) {
      let bgCount = 0;
      for (let x = 0; x < width; x += 2) {
        if (isBg((y * width + x) * 4)) {
          bgCount += 1;
        }
      }
      if (bgCount > bestScore) {
        bestScore = bgCount;
        bestY = y;
      }
    }
    rowBounds.push(bestY);
  }
  rowBounds.push(height);

  return { colBounds, rowBounds };
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = url;
  });
}

function stripGridDividerLines(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cols: number,
  rows: number
) {
  const full = ctx.getImageData(0, 0, width, height).data;
  const colsToClear: number[] = [];
  const rowsToClear: number[] = [];

  for (let c = 0; c <= cols; c++) {
    const approx = Math.round((c * width) / cols);
    const radius = Math.round(width * 0.035);
    for (let x = Math.max(0, approx - radius); x <= Math.min(width - 1, approx + radius); x++) {
      let darkCount = 0;
      let samples = 0;
      for (let y = 0; y < height; y += 3) {
        const off = (y * width + x) * 4;
        const max = Math.max(full[off], full[off + 1], full[off + 2]);
        const min = Math.min(full[off], full[off + 1], full[off + 2]);
        if (max < 195 && max - min < 42) {
          darkCount += 1;
        }
        samples += 1;
      }
      if (samples > 0 && darkCount / samples > 0.68) {
        colsToClear.push(x);
      }
    }
  }

  for (let r = 0; r <= rows; r++) {
    const approx = Math.round((r * height) / rows);
    const radius = Math.round(height * 0.035);
    for (let y = Math.max(0, approx - radius); y <= Math.min(height - 1, approx + radius); y++) {
      let darkCount = 0;
      let samples = 0;
      for (let x = 0; x < width; x += 3) {
        const off = (y * width + x) * 4;
        const max = Math.max(full[off], full[off + 1], full[off + 2]);
        const min = Math.min(full[off], full[off + 1], full[off + 2]);
        if (max < 195 && max - min < 42) {
          darkCount += 1;
        }
        samples += 1;
      }
      if (samples > 0 && darkCount / samples > 0.68) {
        rowsToClear.push(y);
      }
    }
  }

  if (colsToClear.length > 0 || rowsToClear.length > 0) {
    ctx.fillStyle = '#FFFFFF';
    for (const x of colsToClear) {
      ctx.fillRect(Math.max(0, x - 1), 0, 3, height);
    }
    for (const y of rowsToClear) {
      ctx.fillRect(0, Math.max(0, y - 1), width, 3);
    }
  }
}

async function sliceSheet(config: SheetConfig): Promise<SpriteFrame[]> {
  const img = await loadImage(config.url);
  const targetW = Math.min(img.naturalWidth, 2100);
  const scale = targetW / img.naturalWidth;
  const targetH = Math.round(img.naturalHeight * scale);

  const tmp = document.createElement('canvas');
  tmp.width = targetW;
  tmp.height = targetH;
  const ctx = tmp.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const cols = 6;
  const rows = 4;
  if (config.bgMode === 'white') {
    stripGridDividerLines(ctx, targetW, targetH, cols, rows);
  }
  const { colBounds, rowBounds } = findGridBoundaries(ctx, targetW, targetH, cols, rows, config.bgMode);
  const frames: SpriteFrame[] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const sx = colBounds[col];
      const sy = rowBounds[row];
      const sw = Math.max(1, colBounds[col + 1] - sx);
      const sh = Math.max(1, rowBounds[row + 1] - sy);
      if (config.bgMode === 'black') {
        frames.push(extractLuminousVfxFrame(ctx, sx, sy, sw, sh));
      } else {
        frames.push(extractCleanAlphaFrame(ctx, sx, sy, sw, sh, config.anchorMode));
      }
    }
  }
  return frames;
}

async function extractTransparentPortrait(url: string): Promise<string> {
  const img = await loadImage(url);
  const targetW = 540;
  const targetH = Math.round((img.naturalHeight / img.naturalWidth) * targetW);
  const tmp = document.createElement('canvas');
  tmp.width = targetW;
  tmp.height = targetH;
  const ctx = tmp.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, targetW, targetH);
  const frame = extractCleanAlphaFrame(ctx, 0, 0, targetW, targetH, 'feet');
  return frame.canvas.toDataURL('image/png');
}

export function preloadSpriteSheets(): Promise<void> {
  if (loadPromise) return loadPromise;
  loadPromise = (async () => {
    const entries = Object.entries(SHEET_CONFIGS) as Array<[SheetKey, SheetConfig]>;
    const [rivalRes, barbRes, princessRes, ...sheetResults] = await Promise.allSettled([
      extractTransparentPortrait(rivalPortraitUrlRaw),
      extractTransparentPortrait(barbarianPortraitRaw),
      extractTransparentPortrait(princessPortraitRaw),
      ...entries.map(async ([key, config]) => {
        const frames = await sliceSheet(config);
        return [key, frames] as const;
      }),
    ]);

    if (rivalRes.status === 'fulfilled') {
      bank.rivalPortraitDataUrl = rivalRes.value;
    }
    if (barbRes.status === 'fulfilled') {
      bank.barbarianPortraitDataUrl = barbRes.value;
    }
    if (princessRes.status === 'fulfilled') {
      bank.princessPortraitDataUrl = princessRes.value;
    }

    for (const res of sheetResults) {
      if (res.status === 'fulfilled') {
        const [key, frames] = res.value;
        bank.sheets[key] = frames;
      }
    }
    bank.ready = Object.keys(bank.sheets).length > 0;
  })();
  return loadPromise;
}

export function getSpriteBank(): SpriteBank {
  return bank;
}

function pickFrame(sheet: SheetKey, frameIndex: number): SpriteFrame | null {
  const list = bank.sheets[sheet];
  if (!list || list.length === 0) return null;
  const clamped = Math.max(0, Math.min(list.length - 1, Math.floor(frameIndex)));
  return list[clamped];
}

function pickFromSequence(seq: Array<[SheetKey, number]>, progress: number): SpriteFrame | null {
  if (seq.length === 0) return null;
  const idx = Math.max(0, Math.min(seq.length - 1, Math.floor(progress * seq.length)));
  const [sheet, frameIdx] = seq[idx];
  return pickFrame(sheet, frameIdx);
}

function selectPlayerSprite(f: Fighter, globalTick: number): SpriteFrame | null {
  if (f.state === 'idle') {
    // 10-frame ping-pong idle breathing loop across idleWalkRun row 0 + salute ready transition
    const idleSeq = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1];
    const idx = idleSeq[Math.floor(globalTick / 6) % idleSeq.length];
    return pickFrame('playerIdleWalkRun', idx);
  }
  if (f.state === 'walk') {
    if (f.pace === 3) {
      // 12-frame high-density Sprint Run cycle!
      return pickFrame('atlasPlayerLocomotion', 12 + (Math.floor(globalTick / 3) % 12));
    }
    // 12-frame high-density Walking cycle!
    const div = f.pace === 2 ? 4 : 5;
    return pickFrame('atlasPlayerLocomotion', Math.floor(globalTick / div) % 12);
  }
  if (f.state === 'crouch') {
    return pickFrame('playerCrouchLowSlide', 2 + Math.min(3, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'jump') {
    if (f.vy > 7) return pickFrame('playerJumpHitKo', 0);
    if (f.vy > 2) return pickFrame('playerJumpHitKo', 1);
    if (f.vy > -3) return pickFrame('playerJumpHitKo', 2);
    if (f.y > 32) return pickFrame('playerJumpHitKo', 3);
    return pickFrame('playerJumpHitKo', 4);
  }
  if (f.state === 'parry') {
    const progress = Math.min(0.999, f.stateTick / 24);
    if (f.parryHeight === 'high') {
      // 12-frame High Block animation
      return pickFrame('atlasPlayerBlocksHighLow', Math.floor(progress * 12));
    }
    if (f.parryHeight === 'low') {
      // 10-frame Low Block animation (deep crouched block frames 14..23)
      return pickFrame('atlasPlayerBlocksHighLow', 14 + Math.floor(progress * 10));
    }
    // 12-frame Mid Block animation
    return pickFrame('atlasPlayerMidblockThrust', Math.floor(progress * 12));
  }
  if (f.state === 'parryCounter') {
    return pickFrame('playerFinisherVictory', 18 + (Math.floor(globalTick / 4) % 4));
  }
  if (f.state === 'dodge') {
    return pickFrame('playerParryDodgeShove', 6 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'slide') {
    return pickFrame('playerCrouchLowSlide', 12 + Math.min(4, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'shove') {
    return pickFrame('playerParryDodgeShove', 12 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'guardBroken') {
    return pickFrame('playerParryDodgeShove', 18 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'hitstun') {
    return pickFrame('playerJumpHitKo', 12 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'ko') {
    return pickFrame('playerJumpHitKo', 18 + Math.min(5, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'attack' && f.activeMove) {
    const m = f.activeMove;
    const total = m.startup + m.active + m.recovery;
    const progress = Math.min(0.999, f.stateTick / Math.max(1, total));

    if (m.kind === 'thrust') {
      // 12-frame Horizontal Thrust (Estocada)
      return pickFrame('atlasPlayerMidblockThrust', 12 + Math.floor(progress * 12));
    }
    if (m.kind === 'combo1') {
      // 12-frame Diagonal Combo Slash
      return pickFrame('atlasPlayerSlashes', Math.floor(progress * 12));
    }
    if (m.kind === 'combo2') {
      // 10-frame follow-up combo slash + thrust extension
      const seq: Array<[SheetKey, number]> = [
        ['atlasPlayerSlashes', 6],
        ['atlasPlayerSlashes', 7],
        ['atlasPlayerSlashes', 8],
        ['atlasPlayerSlashes', 9],
        ['atlasPlayerMidblockThrust', 15],
        ['atlasPlayerMidblockThrust', 16],
        ['atlasPlayerMidblockThrust', 17],
        ['atlasPlayerMidblockThrust', 19],
        ['atlasPlayerMidblockThrust', 21],
        ['atlasPlayerMidblockThrust', 23],
      ];
      return pickFromSequence(seq, progress);
    }
    if (m.kind === 'combo3') {
      // 12-frame wide sweeping finisher combo
      const seq: Array<[SheetKey, number]> = [
        ['playerHeavyHighCombo', 18],
        ['playerHeavyHighCombo', 19],
        ['playerHeavyHighCombo', 20],
        ['playerHeavyHighCombo', 21],
        ['atlasPlayerSlashes', 8],
        ['atlasPlayerSlashes', 9],
        ['atlasPlayerSlashes', 10],
        ['atlasPlayerSlashes', 11],
        ['playerHeavyHighCombo', 22],
        ['playerHeavyHighCombo', 23],
      ];
      return pickFromSequence(seq, progress);
    }
    if (m.kind === 'heavy') {
      // 12-frame Heavy Two-Handed Overhead Cleave!
      return pickFrame('atlasPlayerSlashes', 12 + Math.floor(progress * 12));
    }
    if (m.kind === 'high') {
      return pickFrame('playerHeavyHighCombo', 12 + Math.floor(progress * 6));
    }
    if (m.kind === 'low') {
      return pickFrame('playerCrouchLowSlide', 6 + Math.floor(progress * 6));
    }
    if (m.kind === 'plunge') {
      return pickFrame('playerJumpHitKo', 6 + Math.floor(progress * 6));
    }
    if (m.kind === 'finisher') {
      // 12-frame Finisher execution!
      return pickFrame('playerFinisherVictory', Math.floor(progress * 12));
    }
  }
  return pickFrame('playerIdleWalkRun', 0);
}

function selectRivalSprite(f: Fighter, globalTick: number): SpriteFrame | null {
  if (f.state === 'idle') {
    const idleSeq = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1];
    const idx = idleSeq[Math.floor(globalTick / 6) % idleSeq.length];
    return pickFrame('rivalIdleWalkRun', idx);
  }
  if (f.state === 'walk') {
    if (f.pace === 3) {
      // Combined 10-frame demonic sprint across atlasRivalLocomotionLow (4..11) + rivalIdleWalkRun (12..17)
      const seq: Array<[SheetKey, number]> = [
        ['atlasRivalLocomotionLow', 4],
        ['atlasRivalLocomotionLow', 5],
        ['atlasRivalLocomotionLow', 6],
        ['atlasRivalLocomotionLow', 7],
        ['atlasRivalLocomotionLow', 8],
        ['atlasRivalLocomotionLow', 9],
        ['atlasRivalLocomotionLow', 10],
        ['atlasRivalLocomotionLow', 11],
        ['rivalIdleWalkRun', 14],
        ['rivalIdleWalkRun', 16],
      ];
      return pickFromSequence(seq, (Math.floor(globalTick / 3) % seq.length) / seq.length);
    }
    // Combined 10-frame predatory walk
    const seq: Array<[SheetKey, number]> = [
      ['atlasRivalLocomotionLow', 0],
      ['atlasRivalLocomotionLow', 1],
      ['atlasRivalLocomotionLow', 2],
      ['atlasRivalLocomotionLow', 3],
      ['rivalIdleWalkRun', 6],
      ['rivalIdleWalkRun', 7],
      ['rivalIdleWalkRun', 8],
      ['rivalIdleWalkRun', 9],
      ['rivalIdleWalkRun', 10],
      ['rivalIdleWalkRun', 11],
    ];
    const div = f.pace === 2 ? 4 : 5;
    return pickFromSequence(seq, (Math.floor(globalTick / div) % seq.length) / seq.length);
  }
  if (f.state === 'crouch') {
    return pickFrame('rivalJumpHitKo', 6 + Math.min(2, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'jump') {
    if (f.vy > 2) return pickFrame('rivalJumpHitKo', 1);
    if (f.y > 28) return pickFrame('rivalJumpHitKo', 2);
    return pickFrame('rivalJumpHitKo', 0);
  }
  if (f.state === 'parry') {
    const progress = Math.min(0.999, f.stateTick / 24);
    if (f.parryHeight === 'high') {
      const seq: Array<[SheetKey, number]> = [
        ['atlasRivalSlashesBlocks', 12],
        ['atlasRivalSlashesBlocks', 13],
        ['atlasRivalSlashesBlocks', 14],
        ['atlasRivalSlashesBlocks', 15],
        ['atlasRivalSlashesBlocks', 16],
        ['rivalBlocksDodge', 1],
        ['rivalBlocksDodge', 2],
        ['rivalBlocksDodge', 3],
        ['rivalBlocksDodge', 4],
        ['atlasRivalSlashesBlocks', 17],
      ];
      return pickFromSequence(seq, progress);
    }
    if (f.parryHeight === 'low') {
      const seq: Array<[SheetKey, number]> = [
        ['atlasRivalLocomotionLow', 12],
        ['atlasRivalLocomotionLow', 13],
        ['atlasRivalLocomotionLow', 14],
        ['atlasRivalLocomotionLow', 15],
        ['atlasRivalLocomotionLow', 16],
        ['atlasRivalLocomotionLow', 17],
        ['rivalJumpHitKo', 6],
        ['rivalJumpHitKo', 7],
        ['rivalJumpHitKo', 8],
      ];
      return pickFromSequence(seq, progress);
    }
    const seq: Array<[SheetKey, number]> = [
      ['atlasRivalSlashesBlocks', 18],
      ['atlasRivalSlashesBlocks', 19],
      ['atlasRivalSlashesBlocks', 20],
      ['atlasRivalSlashesBlocks', 21],
      ['atlasRivalSlashesBlocks', 22],
      ['rivalBlocksDodge', 7],
      ['rivalBlocksDodge', 8],
      ['rivalBlocksDodge', 9],
      ['rivalBlocksDodge', 10],
      ['atlasRivalSlashesBlocks', 23],
    ];
    return pickFromSequence(seq, progress);
  }
  if (f.state === 'parryCounter') {
    return pickFrame('atlasRivalSlashesBlocks', 20);
  }
  if (f.state === 'dodge') {
    return pickFrame('rivalBlocksDodge', 12 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'slide') {
    return pickFrame('rivalBlocksDodge', 13 + Math.min(4, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'shove') {
    return pickFrame('rivalBlocksDodge', 18 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'guardBroken') {
    return pickFrame('rivalJumpHitKo', 9 + Math.min(1, Math.floor(f.stateTick / 6)));
  }
  if (f.state === 'hitstun') {
    return pickFrame('rivalJumpHitKo', 12 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'ko') {
    const seq = [18, 19, 20, 21, 22, 23];
    return pickFrame('rivalJumpHitKo', seq[Math.min(5, Math.floor(f.stateTick / 5))]);
  }
  if (f.state === 'attack' && f.activeMove) {
    const m = f.activeMove;
    const total = m.startup + m.active + m.recovery;
    const progress = Math.min(0.999, f.stateTick / Math.max(1, total));

    if (m.kind === 'thrust') {
      const seq: Array<[SheetKey, number]> = [
        ['rivalAttacksCombo', 0],
        ['rivalAttacksCombo', 1],
        ['atlasRivalLocomotionLow', 18],
        ['atlasRivalLocomotionLow', 19],
        ['atlasRivalLocomotionLow', 20],
        ['rivalAttacksCombo', 2],
        ['rivalAttacksCombo', 3],
        ['rivalAttacksCombo', 4],
        ['rivalAttacksCombo', 5],
      ];
      return pickFromSequence(seq, progress);
    }
    if (m.kind === 'combo1' || m.kind === 'combo2') {
      // 12-frame fluid greatsword slash!
      return pickFrame('atlasRivalSlashesBlocks', Math.floor(progress * 12));
    }
    if (m.kind === 'combo3' || m.kind === 'finisher') {
      const seq: Array<[SheetKey, number]> = [
        ['atlasRivalSlashesBlocks', 6],
        ['atlasRivalSlashesBlocks', 7],
        ['atlasRivalSlashesBlocks', 8],
        ['atlasRivalSlashesBlocks', 9],
        ['rivalAttacksCombo', 20],
        ['rivalAttacksCombo', 21],
        ['rivalAttacksCombo', 22],
        ['rivalAttacksCombo', 23],
      ];
      return pickFromSequence(seq, progress);
    }
    if (m.kind === 'heavy') {
      const seq: Array<[SheetKey, number]> = [
        ['rivalAttacksCombo', 12],
        ['rivalAttacksCombo', 13],
        ['rivalAttacksCombo', 14],
        ['atlasRivalSlashesBlocks', 6],
        ['atlasRivalSlashesBlocks', 7],
        ['atlasRivalSlashesBlocks', 8],
        ['atlasRivalSlashesBlocks', 9],
        ['rivalAttacksCombo', 15],
        ['rivalAttacksCombo', 16],
        ['rivalAttacksCombo', 17],
      ];
      return pickFromSequence(seq, progress);
    }
    if (m.kind === 'high') {
      return pickFrame('rivalAttacksCombo', 18 + Math.floor(progress * 3));
    }
    if (m.kind === 'low') {
      return pickFrame('rivalJumpHitKo', 6 + Math.floor(progress * 3));
    }
    if (m.kind === 'plunge') {
      return pickFrame('rivalJumpHitKo', 3 + Math.floor(progress * 3));
    }
  }
  return pickFrame('rivalIdleWalkRun', 0);
}

function selectBarbarianSprite(f: Fighter, globalTick: number): SpriteFrame | null {
  if (f.state === 'idle') {
    const idleSeq = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1];
    const idx = idleSeq[Math.floor(globalTick / 6) % idleSeq.length];
    return pickFrame('barbarianLocomotion', idx);
  }
  if (f.state === 'walk') {
    if (f.pace === 3) {
      return pickFrame('barbarianLocomotion', 12 + (Math.floor(globalTick / 4) % 6));
    }
    const div = f.pace === 2 ? 5 : 7;
    return pickFrame('barbarianLocomotion', 6 + (Math.floor(globalTick / div) % 6));
  }
  if (f.state === 'crouch') {
    return pickFrame('barbarianLocomotion', 18 + Math.min(2, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'slide') {
    return pickFrame('barbarianLocomotion', 21 + Math.min(2, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'jump') {
    if (f.vy > 7) return pickFrame('barbarianJumpHitKo', 0);
    if (f.vy > 2) return pickFrame('barbarianJumpHitKo', 1);
    if (f.vy > -3) return pickFrame('barbarianJumpHitKo', 2);
    if (f.y > 32) return pickFrame('barbarianJumpHitKo', 4);
    return pickFrame('barbarianJumpHitKo', 5);
  }
  if (f.state === 'parry') {
    const progress = Math.min(0.999, f.stateTick / 24);
    if (f.parryHeight === 'high') {
      return pickFrame('barbarianBlocksDodge', Math.floor(progress * 6));
    }
    if (f.parryHeight === 'low') {
      return pickFrame('barbarianBlocksDodge', 12 + Math.floor(progress * 6));
    }
    return pickFrame('barbarianBlocksDodge', 6 + Math.floor(progress * 6));
  }
  if (f.state === 'parryCounter') {
    return pickFrame('barbarianBlocksDodge', 21 + (Math.floor(f.stateTick / 6) % 3));
  }
  if (f.state === 'dodge') {
    return pickFrame('barbarianBlocksDodge', 18 + Math.min(2, Math.floor(f.stateTick / 5)));
  }
  if (f.state === 'shove') {
    return pickFrame('barbarianThrustHighLow', 18 + Math.min(2, Math.floor(f.stateTick / 6)));
  }
  if (f.state === 'guardBroken') {
    return pickFrame('barbarianJumpHitKo', 6 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'hitstun') {
    return pickFrame('barbarianJumpHitKo', 12 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'ko') {
    return pickFrame('barbarianJumpHitKo', 18 + Math.min(5, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'attack' && f.activeMove) {
    const m = f.activeMove;
    const total = m.startup + m.active + m.recovery;
    const progress = Math.min(0.999, f.stateTick / Math.max(1, total));

    if (m.kind === 'combo1') {
      return pickFrame('barbarianSlashes', Math.floor(progress * 6));
    }
    if (m.kind === 'combo2') {
      return pickFrame('barbarianSlashes', 6 + Math.floor(progress * 6));
    }
    if (m.kind === 'combo3' || m.kind === 'finisher') {
      return pickFrame('barbarianSlashes', 12 + Math.floor(progress * 6));
    }
    if (m.kind === 'heavy') {
      return pickFrame('barbarianSlashes', 18 + Math.floor(progress * 6));
    }
    if (m.kind === 'thrust') {
      return pickFrame('barbarianThrustHighLow', Math.floor(progress * 6));
    }
    if (m.kind === 'high') {
      return pickFrame('barbarianThrustHighLow', 6 + Math.floor(progress * 6));
    }
    if (m.kind === 'low') {
      return pickFrame('barbarianThrustHighLow', 12 + Math.floor(progress * 6));
    }
    if (m.kind === 'plunge') {
      return pickFrame('barbarianThrustHighLow', 21 + Math.min(2, Math.floor(progress * 3)));
    }
  }
  return pickFrame('barbarianLocomotion', 0);
}

function selectPrincessSprite(f: Fighter, globalTick: number): SpriteFrame | null {
  if (f.state === 'idle') {
    const idleSeq = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1];
    const idx = idleSeq[Math.floor(globalTick / 6) % idleSeq.length];
    return pickFrame('princessLocomotion', idx);
  }
  if (f.state === 'walk') {
    if (f.pace === 3) {
      return pickFrame('princessLocomotion', 12 + (Math.floor(globalTick / 4) % 6));
    }
    const div = f.pace === 2 ? 5 : 7;
    return pickFrame('princessLocomotion', 6 + (Math.floor(globalTick / div) % 6));
  }
  if (f.state === 'crouch') {
    return pickFrame('princessLocomotion', 18 + Math.min(2, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'slide') {
    return pickFrame('princessLocomotion', 21 + Math.min(2, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'jump') {
    if (f.vy > 7) return pickFrame('princessJumpHitKo', 0);
    if (f.vy > 2) return pickFrame('princessJumpHitKo', 1);
    if (f.vy > -3) return pickFrame('princessJumpHitKo', 2);
    if (f.y > 32) return pickFrame('princessJumpHitKo', 4);
    return pickFrame('princessJumpHitKo', 5);
  }
  if (f.state === 'parry') {
    const progress = Math.min(0.999, f.stateTick / 24);
    if (f.parryHeight === 'high') {
      return pickFrame('princessBlocksDodge', Math.floor(progress * 6));
    }
    if (f.parryHeight === 'low') {
      return pickFrame('princessBlocksDodge', 12 + Math.floor(progress * 6));
    }
    return pickFrame('princessBlocksDodge', 6 + Math.floor(progress * 6));
  }
  if (f.state === 'parryCounter') {
    return pickFrame('princessBlocksDodge', 21 + (Math.floor(f.stateTick / 6) % 3));
  }
  if (f.state === 'dodge') {
    return pickFrame('princessBlocksDodge', 18 + Math.min(2, Math.floor(f.stateTick / 5)));
  }
  if (f.state === 'shove') {
    return pickFrame('princessThrustHighLow', 18 + Math.min(2, Math.floor(f.stateTick / 6)));
  }
  if (f.state === 'guardBroken') {
    return pickFrame('princessJumpHitKo', 6 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'hitstun') {
    return pickFrame('princessJumpHitKo', 12 + Math.min(5, Math.floor(f.stateTick / 3)));
  }
  if (f.state === 'ko') {
    return pickFrame('princessJumpHitKo', 18 + Math.min(5, Math.floor(f.stateTick / 4)));
  }
  if (f.state === 'attack' && f.activeMove) {
    const m = f.activeMove;
    const total = m.startup + m.active + m.recovery;
    const progress = Math.min(0.999, f.stateTick / Math.max(1, total));

    if (m.kind === 'combo1') {
      return pickFrame('princessSlashes', Math.floor(progress * 6));
    }
    if (m.kind === 'combo2') {
      return pickFrame('princessSlashes', 6 + Math.floor(progress * 6));
    }
    if (m.kind === 'combo3' || m.kind === 'finisher') {
      return pickFrame('princessSlashes', 12 + Math.floor(progress * 6));
    }
    if (m.kind === 'heavy') {
      return pickFrame('princessSlashes', 18 + Math.floor(progress * 6));
    }
    if (m.kind === 'thrust') {
      return pickFrame('princessThrustHighLow', Math.floor(progress * 6));
    }
    if (m.kind === 'high') {
      return pickFrame('princessThrustHighLow', 6 + Math.floor(progress * 6));
    }
    if (m.kind === 'low') {
      return pickFrame('princessThrustHighLow', 12 + Math.floor(progress * 6));
    }
    if (m.kind === 'plunge') {
      return pickFrame('princessThrustHighLow', 21 + Math.min(2, Math.floor(progress * 3)));
    }
  }
  return pickFrame('princessLocomotion', 0);
}

export function getCharacterReferenceFrame(character: CharacterId): SpriteFrame | undefined {
  if (character === 'demon') return bank.sheets.rivalIdleWalkRun?.[0];
  if (character === 'barbarian') return bank.sheets.barbarianLocomotion?.[0];
  if (character === 'princess') return bank.sheets.princessLocomotion?.[0];
  return bank.sheets.playerIdleWalkRun?.[0];
}

export function selectFighterSprite(f: Fighter, globalTick: number): SpriteFrame | null {
  if (!bank.ready) return null;
  if (f.character === 'barbarian') return selectBarbarianSprite(f, globalTick);
  if (f.character === 'princess') return selectPrincessSprite(f, globalTick);
  if (f.character === 'demon') return selectRivalSprite(f, globalTick);
  return selectPlayerSprite(f, globalTick);
}

export interface SlashSpriteDrawSpec {
  frame: SpriteFrame;
  offsetX: number;
  offsetY: number;
  targetSize: number;
  rotation: number;
  flipY: boolean;
  alpha: number;
  tintCrimson: boolean;
  tintAzure?: boolean;
}

export function selectSlashVfxFrame(f: Fighter): SlashSpriteDrawSpec | null {
  if (!bank.ready || f.state !== 'attack' || !f.activeMove) return null;
  const m = f.activeMove;
  const t = f.stateTick;
  if (t < m.startup || t >= m.startup + m.active) return null;

  const isDemon = f.character === 'demon';
  const isPrincess = f.character === 'princess';
  const progress = Math.min(0.999, (t - m.startup) / Math.max(1, m.active));
  const fade = Math.max(0.45, 1 - progress * 0.45);

  if (m.kind === 'thrust' || m.kind === 'finisher') {
    const frame = pickFrame('vfxSlashesAnime', 12 + Math.floor(progress * 6));
    if (!frame) return null;
    return {
      frame,
      offsetX: 92,
      offsetY: -106,
      targetSize: m.kind === 'finisher' ? 235 : 205,
      rotation: 0,
      flipY: false,
      alpha: 0.95 * fade,
      tintCrimson: isDemon,
      tintAzure: isPrincess,
    };
  }

  if (m.kind === 'heavy' || m.kind === 'plunge') {
    const frame = pickFrame('vfxSlashesAnime', 18 + Math.floor(progress * 5));
    if (!frame) return null;
    return {
      frame,
      offsetX: m.kind === 'plunge' ? 38 : 66,
      offsetY: m.kind === 'plunge' ? -68 : -108,
      targetSize: m.kind === 'heavy' ? 235 : 205,
      rotation: m.kind === 'plunge' ? 0.35 : 0.05,
      flipY: false,
      alpha: 0.96 * fade,
      tintCrimson: isDemon,
      tintAzure: isPrincess,
    };
  }

  const baseIdx = isDemon ? 6 : 0;
  const frame = pickFrame('vfxSlashesAnime', baseIdx + Math.floor(progress * 5));
  if (!frame) return null;

  if (m.kind === 'high') {
    return {
      frame,
      offsetX: 62,
      offsetY: -140,
      targetSize: 185,
      rotation: -0.42,
      flipY: false,
      alpha: 0.92 * fade,
      tintCrimson: false,
      tintAzure: isPrincess,
    };
  }
  if (m.kind === 'low') {
    return {
      frame,
      offsetX: 64,
      offsetY: -54,
      targetSize: 178,
      rotation: 0.34,
      flipY: true,
      alpha: 0.92 * fade,
      tintCrimson: false,
      tintAzure: isPrincess,
    };
  }
  if (m.kind === 'combo2') {
    return {
      frame,
      offsetX: 68,
      offsetY: -104,
      targetSize: 192,
      rotation: 0.14,
      flipY: true,
      alpha: 0.92 * fade,
      tintCrimson: false,
      tintAzure: isPrincess,
    };
  }
  if (m.kind === 'combo3') {
    return {
      frame,
      offsetX: 74,
      offsetY: -106,
      targetSize: 220,
      rotation: -0.06,
      flipY: false,
      alpha: 0.95 * fade,
      tintCrimson: false,
      tintAzure: isPrincess,
    };
  }
  return {
    frame,
    offsetX: 66,
    offsetY: -104,
    targetSize: 188,
    rotation: -0.14,
    flipY: false,
    alpha: 0.92 * fade,
    tintCrimson: false,
    tintAzure: isPrincess,
  };
}

export function selectParryBarrierVfxFrame(f: Fighter): { frame: SpriteFrame; alpha: number; offsetY: number } | null {
  if (!bank.ready || f.state !== 'parry' || f.parryWindowTicks <= 0) return null;
  const progress = Math.min(0.999, f.stateTick / 16);
  const baseIdx = f.character === 'demon' ? 6 : 0;
  const frame = pickFrame('vfxParryClash', baseIdx + Math.floor(progress * 5));
  if (!frame) return null;
  const offsetY = f.parryHeight === 'high' ? -154 : f.parryHeight === 'low' ? -54 : -106;
  return {
    frame,
    alpha: Math.max(0.45, 1 - progress * 0.35),
    offsetY,
  };
}

export function selectChargeGlintVfxFrame(f: Fighter): { frame: SpriteFrame; targetSize: number; tintCrimson: boolean } | null {
  if (
    !bank.ready ||
    f.state !== 'attack' ||
    !f.activeMove ||
    (f.activeMove.kind !== 'heavy' && f.activeMove.kind !== 'finisher') ||
    f.stateTick >= f.activeMove.startup
  ) {
    return null;
  }
  const progress = Math.min(0.999, f.stateTick / Math.max(1, f.activeMove.startup));
  const frame = pickFrame('vfxSparksShockwave', 18 + Math.floor(progress * 6));
  if (!frame) return null;
  return {
    frame,
    targetSize: 60 + progress * 58,
    tintCrimson: f.character === 'demon',
  };
}

export interface ParticleSpriteDrawSpec {
  frame: SpriteFrame;
  targetSize: number;
  screenBlend: boolean;
  flipX: boolean;
  tintCrimson: boolean;
}

export function selectParticleVfxFrame(p: Particle): ParticleSpriteDrawSpec | null {
  if (!bank.ready) return null;
  const progress = Math.min(0.999, Math.max(0, 1 - p.life / Math.max(1, p.maxLife)));
  const flipX = (p.dir ?? 1) < 0;

  if (p.kind === 'parryRing') {
    const frame = pickFrame('vfxParryClash', 12 + Math.floor(progress * 5));
    return frame
      ? {
          frame,
          targetSize: 145 + progress * 75,
          screenBlend: true,
          flipX: false,
          tintCrimson: false,
        }
      : null;
  }

  if (p.kind === 'hitBurst') {
    const frame = pickFrame('vfxParryClash', 18 + Math.floor(progress * 5));
    return frame
      ? {
          frame,
          targetSize: (p.size || 130) + progress * 55,
          screenBlend: true,
          flipX,
          tintCrimson: false,
        }
      : null;
  }

  if (p.kind === 'starFlare') {
    const frame = pickFrame('vfxSparksShockwave', 18 + Math.floor(progress * 6));
    return frame
      ? {
          frame,
          targetSize: 96 + Math.sin(progress * Math.PI) * 58,
          screenBlend: true,
          flipX: false,
          tintCrimson: p.variant === 'enemy',
        }
      : null;
  }

  if (p.kind === 'shockwave') {
    const frame = pickFrame('vfxSparksShockwave', 12 + Math.floor(progress * 5));
    return frame
      ? {
          frame,
          targetSize: 140 + progress * 120,
          screenBlend: true,
          flipX: false,
          tintCrimson: p.variant === 'enemy',
        }
      : null;
  }

  if (p.kind === 'spark') {
    const baseIdx = p.variant === 'enemy' ? 6 : 0;
    const count = p.variant === 'enemy' ? 5 : 6;
    const frame = pickFrame('vfxSparksShockwave', baseIdx + Math.floor(progress * count));
    return frame
      ? {
          frame,
          targetSize: 118 + progress * 48,
          screenBlend: true,
          flipX,
          tintCrimson: false,
        }
      : null;
  }

  if (p.kind === 'blood') {
    const frame = pickFrame('vfxDustBlood', 12 + Math.floor(progress * 5));
    return frame
      ? {
          frame,
          targetSize: (p.size || 115) + progress * 45,
          screenBlend: false,
          flipX,
          tintCrimson: false,
        }
      : null;
  }

  if (p.kind === 'windStreak') {
    const frame = pickFrame('vfxDustBlood', 18 + Math.floor(progress * 5));
    return frame
      ? {
          frame,
          targetSize: 132 + progress * 24,
          screenBlend: false,
          flipX,
          tintCrimson: false,
        }
      : null;
  }

  // Dust cloud (ground landing vs directional puff)
  if (p.variant === 'ground') {
    const seq = [6, 7, 8, 3, 4, 5];
    const frame = pickFrame('vfxDustBlood', seq[Math.floor(progress * seq.length)]);
    return frame
      ? {
          frame,
          targetSize: 128 + progress * 42,
          screenBlend: false,
          flipX,
          tintCrimson: false,
        }
      : null;
  }

  const frame = pickFrame('vfxDustBlood', Math.floor(progress * 6));
  return frame
    ? {
        frame,
        targetSize: (p.size || 78) + progress * 34,
        screenBlend: false,
        flipX,
        tintCrimson: false,
      }
    : null;
}
