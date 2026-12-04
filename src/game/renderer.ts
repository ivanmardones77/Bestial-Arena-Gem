import { ARENA_WIDTH } from './engine';
import {
  getCharacterReferenceFrame,
  getSpriteBank,
  selectChargeGlintVfxFrame,
  selectFighterSprite,
  selectParryBarrierVfxFrame,
  selectParticleVfxFrame,
  selectSlashVfxFrame,
  type SpriteFrame,
} from './sprites';
import type { DuelState, Fighter } from './types';

export const CANVAS_WIDTH = ARENA_WIDTH;
export const CANVAS_HEIGHT = 630;
export const GROUND_Y = 534;

const STAGE_BACKDROP_URL = '/assets/aistudio/Arena_de_Ruinas_Medievales_48f2aab6.png';

let backdropImg: HTMLImageElement | null = null;
let backdropLoaded = false;

export function preloadBackdrop(onLoad?: () => void) {
  if (backdropImg) {
    if (backdropLoaded && onLoad) onLoad();
    return;
  }
  backdropImg = new Image();
  backdropImg.onload = () => {
    backdropLoaded = true;
    onLoad?.();
  };
  backdropImg.src = STAGE_BACKDROP_URL;
}

interface AfterimageSample {
  x: number;
  y: number;
  facing: 1 | -1;
  frame: SpriteFrame;
  scale: number;
  tilt: number;
  sx: number;
  sy: number;
  tick: number;
}

const afterimages: Record<'player' | 'enemy', AfterimageSample[]> = {
  player: [],
  enemy: [],
};

interface AmbientMote {
  x: number;
  y: number;
  r: number;
  speedX: number;
  speedY: number;
  phase: number;
  alpha: number;
}

const AMBIENT_MOTES: AmbientMote[] = Array.from({ length: 26 }, (_, i) => ({
  x: ((i * 173) % CANVAS_WIDTH),
  y: 60 + ((i * 97) % 440),
  r: 1.2 + (i % 3) * 0.7,
  speedX: 0.14 + (i % 4) * 0.05,
  speedY: -0.08 - (i % 3) * 0.04,
  phase: i * 0.9,
  alpha: 0.2 + (i % 5) * 0.07,
}));

function getPoseDeformation(f: Fighter, globalTick: number) {
  let sx = 1;
  let sy = 1;
  let tilt = 0;
  let bobY = 0;

  if (f.landingSquashTicks > 0) {
    const t = f.landingSquashTicks / 7;
    sx = 1 + 0.1 * t;
    sy = 1 - 0.11 * t;
  } else if (f.state === 'idle') {
    const breath = Math.sin(globalTick * 0.09 + (f.id === 'player' ? 0 : 1.5));
    sy = 1 + breath * 0.014;
    sx = 1 - breath * 0.008;
  } else if (f.state === 'walk') {
    const freq = f.pace === 3 ? 0.38 : f.pace === 2 ? 0.25 : 0.16;
    bobY = Math.abs(Math.sin(globalTick * freq)) * (f.pace === 3 ? -4 : -2);
    tilt = f.pace === 3 ? 0.06 : 0.025;
  } else if (f.state === 'jump') {
    if (f.vy > 3) {
      sy = 1.07;
      sx = 0.94;
    } else if (f.vy < -4) {
      sy = 1.04;
      sx = 0.96;
      tilt = 0.05;
    }
  } else if (f.state === 'dodge') {
    tilt = -0.1;
    sx = 1.05;
    sy = 0.96;
  } else if (f.state === 'slide') {
    tilt = -0.08;
    sx = 1.08;
    sy = 0.93;
  } else if (f.state === 'hitstun' || f.state === 'guardBroken') {
    tilt = -0.09;
    sx = 0.95;
    sy = 1.04;
  } else if (f.state === 'attack' && f.activeMove) {
    const m = f.activeMove;
    if (f.stateTick < m.startup) {
      tilt = -0.05;
      sy = 0.97;
      sx = 1.03;
    } else if (f.stateTick < m.startup + m.active) {
      tilt = 0.065;
      sx = 1.05;
      sy = 0.97;
    }
  }

  return { sx, sy, tilt, bobY };
}

function drawCenteredSpriteFrame(
  ctx: CanvasRenderingContext2D,
  frame: SpriteFrame,
  x: number,
  y: number,
  targetSize: number,
  options?: {
    rotation?: number;
    flipX?: boolean;
    flipY?: boolean;
    alpha?: number;
    screenBlend?: boolean;
    tintCrimson?: boolean;
    tintAzure?: boolean;
  }
) {
  const maxDim = Math.max(1, Math.max(frame.width, frame.height));
  const scale = targetSize / maxDim;
  const dw = frame.width * scale;
  const dh = frame.height * scale;

  ctx.save();
  ctx.translate(x, y);
  if (options?.rotation) ctx.rotate(options.rotation);
  if (options?.flipX || options?.flipY) {
    ctx.scale(options.flipX ? -1 : 1, options.flipY ? -1 : 1);
  }
  if (options?.screenBlend) {
    ctx.globalCompositeOperation = 'screen';
  }
  if (options?.alpha !== undefined) {
    ctx.globalAlpha = options.alpha;
  }
  if (options?.tintCrimson) {
    ctx.filter = 'hue-rotate(-38deg) saturate(1.45) brightness(0.96)';
  } else if (options?.tintAzure) {
    ctx.filter = 'hue-rotate(175deg) saturate(1.35) brightness(1.12)';
  }
  ctx.drawImage(
    frame.canvas,
    -frame.anchorX * scale,
    -frame.anchorY * scale,
    dw,
    dh
  );
  ctx.restore();
}

function drawFighterWithEffects(
  ctx: CanvasRenderingContext2D,
  f: Fighter,
  globalTick: number,
  showHitboxes: boolean,
  recordTrail: boolean,
  isMirrorEnemy = false
) {
  const isPlayer = f.id === 'player';
  const baseX = f.x;
  const baseY = GROUND_Y - f.y;

  // Multi-layered soft ground contact shadow + subtle ambient rim tint
  const shadowScale = Math.max(0.38, 1 - f.y / 260);
  ctx.save();
  ctx.fillStyle = 'rgba(6, 8, 14, 0.54)';
  ctx.beginPath();
  ctx.ellipse(baseX, GROUND_Y + 4, 48 * shadowScale, 11 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = isPlayer ? 'rgba(245, 158, 11, 0.14)' : 'rgba(220, 38, 38, 0.16)';
  ctx.beginPath();
  ctx.ellipse(baseX, GROUND_Y + 4, 30 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const bank = getSpriteBank();
  const frame = selectFighterSprite(f, globalTick);

  if (bank.ready && frame) {
    const idleRef = getCharacterReferenceFrame(f.character);
    const refHeight = idleRef ? idleRef.height : 200;
    const targetIdlePx = f.character === 'princess' ? 198 : f.character === 'knight' ? 204 : 214;
    const scale = targetIdlePx / Math.max(80, refHeight);

    const deform = getPoseDeformation(f, globalTick);

    // Record afterimage trail on fast bursts / high-speed moves
    const fastMove =
      (f.state === 'walk' && f.pace === 3) ||
      f.state === 'dodge' ||
      f.state === 'slide' ||
      f.state === 'shove' ||
      f.state === 'parryCounter' ||
      (f.state === 'attack' &&
        (f.activeMove?.kind === 'thrust' ||
          f.activeMove?.kind === 'heavy' ||
          f.activeMove?.kind === 'combo3' ||
          f.activeMove?.kind === 'finisher' ||
          f.activeMove?.kind === 'plunge'));

    const trail = afterimages[f.id];
    if (recordTrail) {
      if (fastMove && globalTick % 2 === 0) {
        trail.push({
          x: baseX,
          y: baseY + deform.bobY,
          facing: f.facing,
          frame,
          scale,
          tilt: deform.tilt,
          sx: deform.sx,
          sy: deform.sy,
          tick: globalTick,
        });
        if (trail.length > 4) trail.shift();
      } else if (!fastMove && trail.length > 0 && globalTick % 2 === 0) {
        trail.shift();
      }
    }

    // Draw afterimage ghosts
    for (let i = 0; i < trail.length; i++) {
      const ghost = trail[i];
      const age = globalTick - ghost.tick;
      if (age <= 0 || age > 10) continue;
      const gAlpha = (1 - age / 10) * 0.24;
      const gw = ghost.frame.width * ghost.scale;
      const gh = ghost.frame.height * ghost.scale;
      ctx.save();
      ctx.translate(ghost.x, ghost.y);
      ctx.scale(ghost.facing * ghost.sx, ghost.sy);
      ctx.rotate(ghost.tilt);
      ctx.globalAlpha = gAlpha;
      ctx.filter =
        f.character === 'demon'
          ? 'sepia(0.9) saturate(3.2) hue-rotate(-45deg) brightness(0.95)'
          : f.character === 'barbarian'
            ? 'sepia(0.85) saturate(2.8) hue-rotate(-18deg) brightness(1.08)'
            : f.character === 'princess'
              ? 'sepia(0.6) saturate(2.6) hue-rotate(175deg) brightness(1.18)'
              : 'sepia(0.8) saturate(2.5) hue-rotate(-10deg) brightness(1.15)';
      ctx.drawImage(
        ghost.frame.canvas,
        -ghost.frame.anchorX * ghost.scale,
        -ghost.frame.anchorY * ghost.scale,
        gw,
        gh
      );
      ctx.restore();
    }

    const drawW = frame.width * scale;
    const drawH = frame.height * scale;
    const ox = -frame.anchorX * scale;
    const oy = -frame.anchorY * scale;

    ctx.save();
    ctx.translate(baseX, baseY + deform.bobY);
    ctx.scale(f.facing * deform.sx, deform.sy);
    ctx.rotate(deform.tilt);

    if (f.invulnTicks > 0) {
      ctx.globalAlpha = 0.68;
    }
    if (isMirrorEnemy) {
      ctx.filter = 'hue-rotate(-22deg) saturate(1.18) brightness(0.92)';
    }

    ctx.drawImage(frame.canvas, ox, oy, drawW, drawH);

    // Hit flash rim impact
    if (f.flashTicks > 0) {
      ctx.save();
      ctx.globalAlpha = 0.65;
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(frame.canvas, ox, oy, drawW, drawH);
      ctx.restore();
    }

    // Windup blade charge glint sprite before heavy / finisher release
    const chargeGlint = selectChargeGlintVfxFrame(f);
    if (chargeGlint) {
      drawCenteredSpriteFrame(ctx, chargeGlint.frame, -14, -162, chargeGlint.targetSize, {
        screenBlend: true,
        tintCrimson: chargeGlint.tintCrimson,
      });
    }

    // Active 3-height precision block barrier sprite
    const parryBarrier = selectParryBarrierVfxFrame(f);
    if (parryBarrier) {
      drawCenteredSpriteFrame(ctx, parryBarrier.frame, 42, parryBarrier.offsetY, 146, {
        alpha: parryBarrier.alpha,
        screenBlend: true,
      });
    }

    // Anime sword slash & thrust sprite waves
    const slashVfx = selectSlashVfxFrame(f);
    if (slashVfx) {
      drawCenteredSpriteFrame(
        ctx,
        slashVfx.frame,
        slashVfx.offsetX,
        slashVfx.offsetY,
        slashVfx.targetSize,
        {
          rotation: slashVfx.rotation,
          flipY: slashVfx.flipY,
          alpha: slashVfx.alpha,
          screenBlend: true,
          tintCrimson: slashVfx.tintCrimson,
          tintAzure: slashVfx.tintAzure,
        }
      );
    }

    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(baseX, baseY);
    ctx.scale(f.facing, 1);
    ctx.fillStyle = isPlayer ? '#7F1D1D' : '#1E293B';
    ctx.beginPath();
    ctx.roundRect(-20, -138, 40, 134, 8);
    ctx.fill();
    ctx.restore();
  }

  // Optional Hitbox / Geometry Debug Overlay
  if (showHitboxes) {
    ctx.save();
    const hHeight = f.state === 'crouch' || f.state === 'slide' ? 92 : 148;
    ctx.strokeStyle = isPlayer ? 'rgba(245, 158, 11, 0.75)' : 'rgba(239, 68, 68, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(baseX - 30, baseY - hHeight, 60, hHeight);
    if (f.activeMove && f.activeMove.reach > 0) {
      const m = f.activeMove;
      const active = f.stateTick >= m.startup && f.stateTick < m.startup + m.active;
      ctx.strokeStyle = active ? '#22C55E' : 'rgba(148, 163, 184, 0.45)';
      ctx.strokeRect(
        f.facing === 1 ? baseX : baseX - m.reach,
        baseY - 122,
        m.reach,
        92
      );
    }
    ctx.restore();
  }
}

interface CameraState {
  x: number;
  y: number;
  zoom: number;
  lastTick: number;
}

const camera: CameraState = {
  x: CANVAS_WIDTH * 0.5,
  y: CANVAS_HEIGHT * 0.5,
  zoom: 1.18,
  lastTick: -1,
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function updateCamera(state: DuelState) {
  const p = state.player;
  const e = state.enemy;
  const dist = Math.abs(p.x - e.x);
  const midX = (p.x + e.x) * 0.5;
  const maxAirY = Math.max(p.y, e.y);

  // Much closer cinematic fighting-game zoom:
  // 1.15x when far apart -> 1.40x in close sword range -> 1.50x on parries, heavies & finishers!
  const closeness = clamp(1 - (dist - 105) / 390, 0, 1);
  let targetZoom = 1.15 + closeness * 0.25;

  const dramaticMoment =
    p.activeMove?.kind === 'finisher' ||
    e.activeMove?.kind === 'finisher' ||
    p.activeMove?.kind === 'heavy' ||
    e.activeMove?.kind === 'heavy' ||
    p.state === 'parryCounter' ||
    e.state === 'parryCounter';

  if (dramaticMoment) {
    targetZoom = Math.max(targetZoom, 1.48);
  } else if (state.winner) {
    targetZoom = 1.42;
  }

  // Frame the lower courtyard so fighters occupy the hero center-lower band cleanly
  const targetFocusY = CANVAS_HEIGHT * 0.5 + 108 - maxAirY * 0.35;

  const isReset = state.tick <= 1;
  const posLerp = isReset ? 0.55 : 0.13;
  const zoomLerp = isReset ? 0.55 : 0.085;

  camera.zoom += (targetZoom - camera.zoom) * zoomLerp;

  const halfW = (CANVAS_WIDTH / camera.zoom) * 0.5;
  const halfH = (CANVAS_HEIGHT / camera.zoom) * 0.5;

  const clampedTargetX = clamp(midX, halfW, CANVAS_WIDTH - halfW);
  const clampedTargetY = clamp(targetFocusY, halfH, CANVAS_HEIGHT - halfH);

  camera.x += (clampedTargetX - camera.x) * posLerp;
  camera.y += (clampedTargetY - camera.y) * posLerp;

  camera.x = clamp(camera.x, halfW, CANVAS_WIDTH - halfW);
  camera.y = clamp(camera.y, halfH, CANVAS_HEIGHT - halfH);
}

function drawCourtyardAtmosphere(ctx: CanvasRenderingContext2D, globalTick: number) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Diagonal volumetric sunbeams streaming from the rose window & arches
  const beamPulse = 0.08 + Math.sin(globalTick * 0.025) * 0.02;
  const beamGrad = ctx.createLinearGradient(160, 0, 680, CANVAS_HEIGHT);
  beamGrad.addColorStop(0, `rgba(254, 240, 199, ${beamPulse * 1.4})`);
  beamGrad.addColorStop(0.55, `rgba(253, 224, 145, ${beamPulse * 0.65})`);
  beamGrad.addColorStop(1, 'rgba(253, 224, 145, 0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(110, 0);
  ctx.lineTo(390, 0);
  ctx.lineTo(790, CANVAS_HEIGHT);
  ctx.lineTo(420, CANVAS_HEIGHT);
  ctx.closePath();
  ctx.fill();

  // Floating sunlit dust motes
  for (const m of AMBIENT_MOTES) {
    const mx = (m.x + globalTick * m.speedX) % CANVAS_WIDTH;
    const my = ((m.y + globalTick * m.speedY + Math.sin(globalTick * 0.04 + m.phase) * 14) + CANVAS_HEIGHT) % CANVAS_HEIGHT;
    const flicker = m.alpha * (0.65 + 0.35 * Math.sin(globalTick * 0.07 + m.phase));
    ctx.fillStyle = `rgba(254, 243, 199, ${flicker})`;
    ctx.beginPath();
    ctx.arc(mx, my, m.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function renderArena(
  ctx: CanvasRenderingContext2D,
  state: DuelState,
  showHitboxes: boolean
) {
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const tickChanged = state.tick !== camera.lastTick;
  camera.lastTick = state.tick;
  if (state.tick <= 1) {
    afterimages.player.length = 0;
    afterimages.enemy.length = 0;
  }

  updateCamera(state);
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.save();

  // Apply close dynamic zoom & horizontal tracking
  ctx.translate(CANVAS_WIDTH * 0.5, CANVAS_HEIGHT * 0.5);
  ctx.scale(camera.zoom, camera.zoom);
  ctx.translate(-camera.x, -camera.y);

  if (state.cameraShake > 0.25) {
    const sx = (Math.random() - 0.5) * state.cameraShake * 1.5;
    const sy = (Math.random() - 0.5) * state.cameraShake * 1.05;
    ctx.translate(sx, sy);
  }

  // Stage Backdrop (Arena_de_Ruinas_Medievales) with subtle parallax
  if (backdropLoaded && backdropImg) {
    const iw = backdropImg.naturalWidth;
    const ih = backdropImg.naturalHeight;
    const scale = Math.max(CANVAS_WIDTH / iw, CANVAS_HEIGHT / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const parallaxShift = clamp((camera.x - CANVAS_WIDTH * 0.5) * 0.16, -42, 42);
    const dx = (CANVAS_WIDTH - dw) * 0.5 + parallaxShift;
    const dy = (CANVAS_HEIGHT - dh) * 0.55;
    ctx.drawImage(backdropImg, dx, dy, dw, dh);

    // Subtle ground contrast veil
    const veil = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    veil.addColorStop(0, 'rgba(11, 14, 20, 0.12)');
    veil.addColorStop(0.75, 'rgba(11, 14, 20, 0.04)');
    veil.addColorStop(1, 'rgba(11, 14, 20, 0.45)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  } else {
    const fallbackGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    fallbackGrad.addColorStop(0, '#1E293B');
    fallbackGrad.addColorStop(1, '#0F172A');
    ctx.fillStyle = fallbackGrad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  // Courtyard sunlight shafts & motes behind fighters
  drawCourtyardAtmosphere(ctx, state.tick);

  // Draw fighters (active attacker in front!)
  const isMirror = state.playerCharacter === state.enemyCharacter;
  const playerAttacking = state.player.state === 'attack';
  if (playerAttacking) {
    drawFighterWithEffects(ctx, state.enemy, state.tick, showHitboxes, tickChanged, isMirror);
    drawFighterWithEffects(ctx, state.player, state.tick, showHitboxes, tickChanged, false);
  } else {
    drawFighterWithEffects(ctx, state.player, state.tick, showHitboxes, tickChanged, false);
    drawFighterWithEffects(ctx, state.enemy, state.tick, showHitboxes, tickChanged, isMirror);
  }

  // Generated Anime VFX Sprite Effects (Parry clashes, Blood splatters, Sparks, Dust clouds, Shockwaves, Wind streaks)
  for (const p of state.particles) {
    const alpha = Math.min(1, (p.life / Math.max(1, p.maxLife)) * 1.35);
    const py = p.kind === 'shockwave' ? GROUND_Y + 2 : GROUND_Y - p.y;
    const spec = selectParticleVfxFrame(p);
    if (spec) {
      drawCenteredSpriteFrame(ctx, spec.frame, p.x, py, spec.targetSize, {
        alpha,
        rotation: p.angle ?? 0,
        flipX: spec.flipX,
        screenBlend: spec.screenBlend,
        tintCrimson: spec.tintCrimson,
      });
    } else {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, py, Math.min(8, p.size * 0.08), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Floating combat callouts
  for (const c of state.callouts) {
    const alpha = Math.min(1, (c.life / c.maxLife) * 1.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '700 18px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.88)';
    ctx.fillText(c.text, c.x + 1.5, GROUND_Y - c.y + 1.5);
    ctx.fillStyle = c.color;
    ctx.fillText(c.text, c.x, GROUND_Y - c.y);
    ctx.restore();
  }

  ctx.restore();

  // Screen-space dramatic radial vignette (tightens during hitstop / finishers / KO)
  const dramatic = state.hitstopTicks > 0 || state.winner !== null;
  const vigAlpha = dramatic ? 0.42 : 0.24;
  const vig = ctx.createRadialGradient(
    CANVAS_WIDTH * 0.5,
    CANVAS_HEIGHT * 0.5,
    CANVAS_WIDTH * 0.28,
    CANVAS_WIDTH * 0.5,
    CANVAS_HEIGHT * 0.5,
    CANVAS_WIDTH * 0.68
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, `rgba(5, 7, 12, ${vigAlpha})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}
