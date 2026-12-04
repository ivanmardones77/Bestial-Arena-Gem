import { arenaAudio } from './audio';
import type {
  AIStyle,
  BlockHeight,
  CharacterId,
  DuelState,
  Fighter,
  InputSnapshot,
  MoveKind,
  MoveSpec,
  Pace,
} from './types';

export const ARENA_WIDTH = 1120;
export const ARENA_LEFT_BOUND = 88;
export const ARENA_RIGHT_BOUND = ARENA_WIDTH - 88;
export const GRAVITY = 0.78;
export const JUMP_VELOCITY = 14.5;

export const PACE_SPEEDS: Record<Pace, number> = {
  1: 2.5,
  2: 4.3,
  3: 6.5,
};

export const MOVES: Record<MoveKind, MoveSpec> = {
  combo1: {
    kind: 'combo1',
    label: 'Tajo I',
    startup: 8,
    active: 5,
    recovery: 11,
    reach: 175,
    damage: 1,
    lungeSpeed: 2.4,
    knockback: 28,
    hitstun: 16,
    height: 'mid',
  },
  combo2: {
    kind: 'combo2',
    label: 'Tajo II',
    startup: 7,
    active: 5,
    recovery: 11,
    reach: 178,
    damage: 1,
    lungeSpeed: 3.1,
    knockback: 32,
    hitstun: 16,
    height: 'mid',
  },
  combo3: {
    kind: 'combo3',
    label: 'Tajo III',
    startup: 9,
    active: 6,
    recovery: 15,
    reach: 185,
    damage: 1,
    lungeSpeed: 4.0,
    knockback: 54,
    hitstun: 20,
    height: 'mid',
  },
  thrust: {
    kind: 'thrust',
    label: 'Estocada',
    startup: 9,
    active: 6,
    recovery: 13,
    reach: 198,
    damage: 1,
    lungeSpeed: 5.2,
    knockback: 42,
    hitstun: 18,
    height: 'mid',
  },
  heavy: {
    kind: 'heavy',
    label: 'Fuerte',
    startup: 16,
    active: 7,
    recovery: 18,
    reach: 188,
    damage: 2,
    lungeSpeed: 3.4,
    knockback: 70,
    hitstun: 24,
    height: 'high',
  },
  high: {
    kind: 'high',
    label: 'Alto',
    startup: 9,
    active: 6,
    recovery: 12,
    reach: 182,
    damage: 1,
    lungeSpeed: 2.2,
    knockback: 38,
    hitstun: 18,
    height: 'high',
  },
  low: {
    kind: 'low',
    label: 'Bajo',
    startup: 8,
    active: 5,
    recovery: 13,
    reach: 172,
    damage: 1,
    lungeSpeed: 2.8,
    knockback: 30,
    hitstun: 17,
    height: 'low',
  },
  plunge: {
    kind: 'plunge',
    label: 'Picado',
    startup: 7,
    active: 14,
    recovery: 12,
    reach: 168,
    damage: 1,
    lungeSpeed: 4.2,
    knockback: 46,
    hitstun: 20,
    height: 'high',
  },
  dodge: {
    kind: 'dodge',
    label: 'Esquiva',
    startup: 2,
    active: 11,
    recovery: 7,
    reach: 0,
    damage: 0,
    lungeSpeed: -7.4,
    knockback: 0,
    hitstun: 0,
    height: 'mid',
  },
  slide: {
    kind: 'slide',
    label: 'Deslizamiento',
    startup: 2,
    active: 12,
    recovery: 8,
    reach: 0,
    damage: 0,
    lungeSpeed: 8.6,
    knockback: 0,
    hitstun: 0,
    height: 'low',
  },
  shove: {
    kind: 'shove',
    label: 'Empujón',
    startup: 6,
    active: 5,
    recovery: 12,
    reach: 112,
    damage: 0,
    lungeSpeed: 3.6,
    knockback: 105,
    hitstun: 22,
    height: 'mid',
    unblockable: true,
  },
  finisher: {
    kind: 'finisher',
    label: 'Remate',
    startup: 11,
    active: 8,
    recovery: 18,
    reach: 192,
    damage: 1,
    lungeSpeed: 6.5,
    knockback: 90,
    hitstun: 32,
    height: 'mid',
    unblockable: true,
  },
  parryHigh: {
    kind: 'parryHigh',
    label: 'Bloqueo Alto',
    startup: 0,
    active: 14,
    recovery: 10,
    reach: 0,
    damage: 0,
    lungeSpeed: 0,
    knockback: 0,
    hitstun: 0,
    height: 'high',
  },
  parryMid: {
    kind: 'parryMid',
    label: 'Bloqueo Medio',
    startup: 0,
    active: 14,
    recovery: 10,
    reach: 0,
    damage: 0,
    lungeSpeed: 0,
    knockback: 0,
    hitstun: 0,
    height: 'mid',
  },
  parryLow: {
    kind: 'parryLow',
    label: 'Bloqueo Bajo',
    startup: 0,
    active: 14,
    recovery: 10,
    reach: 0,
    damage: 0,
    lungeSpeed: 0,
    knockback: 0,
    hitstun: 0,
    height: 'low',
  },
};

export const CHARACTER_NAMES: Record<CharacterId, string> = {
  knight: 'Caballero Errante',
  demon: 'Caballero Demoníaco',
  barbarian: 'Bárbaro del Hacha',
  princess: 'Princesa Guerrera',
};

export function createFighter(
  id: 'player' | 'enemy',
  x: number,
  facing: 1 | -1,
  character: CharacterId = id === 'player' ? 'knight' : 'demon'
): Fighter {
  return {
    id,
    character,
    name: CHARACTER_NAMES[character],
    x,
    y: 0,
    vx: 0,
    vy: 0,
    facing,
    hp: 5,
    maxHp: 5,
    pace: 2,
    state: 'idle',
    stateTick: 0,
    activeMove: null,
    moveHitApplied: false,
    comboQueued: false,
    comboStep: 0,
    parryHeight: 'mid',
    parryWindowTicks: 0,
    parryArmCount: 0,
    prevParryHeld: false,
    invulnTicks: 0,
    stunTicks: 0,
    flashTicks: 0,
    landingSquashTicks: 0,
    lastActionLabel: '',
    attacksThrown: 0,
    parriesLanded: 0,
    hitsLanded: 0,
  };
}

export function createDuelState(
  aiStyle: AIStyle,
  seed = 47,
  playerCharacter: CharacterId = 'knight',
  enemyCharacter: CharacterId = 'demon'
): DuelState {
  return {
    tick: 0,
    aiStyle,
    playerCharacter,
    enemyCharacter,
    player: createFighter('player', 340, 1, playerCharacter),
    enemy: createFighter('enemy', 780, -1, enemyCharacter),
    hitstopTicks: 0,
    cameraShake: 0,
    particles: [],
    callouts: [],
    nextCalloutId: 1,
    winner: null,
    finishReason: null,
    aiCooldownTicks: 18,
    rngState: seed >>> 0,
  };
}

function nextRand(state: DuelState): number {
  state.rngState = (state.rngState * 1664525 + 1013904223) >>> 0;
  return state.rngState / 4294967296;
}

function addCallout(state: DuelState, x: number, y: number, text: string, color: string) {
  state.callouts.push({
    id: state.nextCalloutId++,
    x,
    y,
    text,
    color,
    life: 44,
    maxLife: 44,
  });
}

function spawnParticles(
  state: DuelState,
  x: number,
  y: number,
  count: number,
  kind: 'spark' | 'blood' | 'dust' | 'parryRing' | 'shockwave' | 'starFlare' | 'hitBurst' | 'windStreak',
  color: string,
  dir: number,
  variant?: 'player' | 'enemy' | 'ground',
  angle = 0
) {
  if (kind === 'parryRing' || kind === 'shockwave' || kind === 'starFlare' || kind === 'hitBurst' || kind === 'windStreak') {
    const life =
      kind === 'parryRing'
        ? 18
        : kind === 'shockwave'
          ? 20
          : kind === 'hitBurst'
            ? 16
            : kind === 'windStreak'
              ? 15
              : 14;
    state.particles.push({
      x,
      y,
      vx: kind === 'windStreak' ? dir * 1.4 : 0,
      vy: 0,
      life,
      maxLife: life,
      size: kind === 'hitBurst' ? 142 : kind === 'starFlare' ? 110 : 120,
      color,
      dir: dir === 0 ? 1 : dir,
      angle,
      variant,
      kind,
    });
    return;
  }

  if (kind === 'spark') {
    state.particles.push({
      x,
      y,
      vx: dir * 0.85,
      vy: 0.4,
      life: 16,
      maxLife: 16,
      size: 122,
      color,
      dir: dir === 0 ? 1 : dir,
      angle,
      variant,
      kind,
    });
    return;
  }

  if (kind === 'blood') {
    const bursts = count >= 14 ? 2 : 1;
    for (let i = 0; i < bursts; i++) {
      state.particles.push({
        x: x + i * dir * 12,
        y: y + (i === 1 ? 14 : 0),
        vx: dir * (1.2 + i * 0.6),
        vy: i === 1 ? 0.6 : -0.2,
        life: 16 + i * 3,
        maxLife: 16 + i * 3,
        size: count >= 14 ? 132 : 108,
        color,
        dir: dir === 0 ? 1 : dir,
        angle: i === 1 ? -0.28 : angle,
        variant,
        kind,
      });
    }
    return;
  }

  // Dust puff sprite(s)
  const puffs = variant === 'ground' ? 1 : Math.min(2, Math.max(1, Math.floor(count / 4)));
  for (let i = 0; i < puffs; i++) {
    state.particles.push({
      x: x + (i - (puffs - 1) * 0.5) * 18,
      y: variant === 'ground' ? 14 : y + 16,
      vx: dir * (0.8 + i * 0.4),
      vy: variant === 'ground' ? 0.15 : 0.65,
      life: variant === 'ground' ? 18 : 16,
      maxLife: variant === 'ground' ? 18 : 16,
      size: variant === 'ground' ? 132 : 76,
      color,
      dir: dir === 0 ? 1 : dir,
      angle,
      variant,
      kind: 'dust',
    });
  }
}

export function emptyInput(): InputSnapshot {
  return {
    left: false,
    right: false,
    crouch: false,
    jumpPressed: false,
    attackPressed: false,
    parryPressed: false,
    parryHighPressed: false,
    parryLowPressed: false,
    parryHeld: false,
    thrustPressed: false,
    dodgePressed: false,
    shovePressed: false,
    finisherPressed: false,
    heavyPressed: false,
    highPressed: false,
    shiftHeld: false,
  };
}

function startMove(fighter: Fighter, kind: MoveKind, sound = true) {
  const spec = MOVES[kind];
  fighter.activeMove = spec;
  fighter.stateTick = 0;
  fighter.moveHitApplied = false;
  fighter.comboQueued = false;
  fighter.lastActionLabel = spec.label;

  if (kind === 'parryHigh' || kind === 'parryMid' || kind === 'parryLow') {
    fighter.state = 'parry';
    fighter.parryHeight = spec.height;
    fighter.parryWindowTicks = spec.active;
    fighter.parryArmCount += 1;
    fighter.vx = 0;
    return;
  }

  if (kind === 'dodge') {
    fighter.state = 'dodge';
    fighter.invulnTicks = spec.active;
    fighter.vx = fighter.facing * spec.lungeSpeed;
    if (sound) arenaAudio.playDodge();
    return;
  }

  if (kind === 'slide') {
    fighter.state = 'slide';
    fighter.invulnTicks = 8;
    fighter.vx = fighter.facing * spec.lungeSpeed;
    if (sound) arenaAudio.playDodge();
    return;
  }

  if (kind === 'shove') {
    fighter.state = 'shove';
    fighter.vx = fighter.facing * spec.lungeSpeed;
    if (sound) arenaAudio.playSwing(false);
    return;
  }

  fighter.state = 'attack';
  fighter.attacksThrown += 1;
  if (kind === 'combo1') fighter.comboStep = 1;
  else if (kind === 'combo2') fighter.comboStep = 2;
  else if (kind === 'combo3') fighter.comboStep = 3;
  else fighter.comboStep = 0;

  if (kind === 'plunge') {
    fighter.vy = Math.min(fighter.vy, -11);
    fighter.vx = fighter.facing * spec.lungeSpeed;
  } else {
    fighter.vx = fighter.facing * spec.lungeSpeed * 0.45;
  }
  if (sound) arenaAudio.playSwing(kind === 'heavy' || kind === 'finisher');
}

function canAcceptAction(fighter: Fighter): boolean {
  return (
    fighter.state === 'idle' ||
    fighter.state === 'walk' ||
    fighter.state === 'crouch' ||
    fighter.state === 'jump' ||
    fighter.state === 'parryCounter'
  );
}

function resolveBlockKind(input: InputSnapshot): MoveKind | null {
  if (input.parryHighPressed) return 'parryHigh';
  if (input.parryLowPressed) return 'parryLow';
  if (input.parryPressed || input.parryHeld) {
    if (input.shiftHeld) return 'parryHigh';
    if (input.crouch) return 'parryLow';
    return 'parryMid';
  }
  return null;
}

function applyFighterInputs(state: DuelState, fighter: Fighter, opponent: Fighter, input: InputSnapshot) {
  if (fighter.state === 'ko' || fighter.state === 'hitstun' || fighter.state === 'guardBroken') {
    fighter.prevParryHeld = input.parryHeld;
    return;
  }

  if (input.paceSelect) {
    fighter.pace = input.paceSelect;
  }

  // Rising-edge parry rule: holding K only arms once per press!
  const anyParryEdge =
    input.parryPressed ||
    input.parryHighPressed ||
    input.parryLowPressed ||
    (input.parryHeld && !fighter.prevParryHeld);
  fighter.prevParryHeld = input.parryHeld;

  // Chain combo if currently in combo1/combo2 active/recovery
  if (
    fighter.state === 'attack' &&
    fighter.activeMove &&
    (fighter.activeMove.kind === 'combo1' || fighter.activeMove.kind === 'combo2') &&
    input.attackPressed &&
    !input.shiftHeld &&
    !input.crouch
  ) {
    fighter.comboQueued = true;
  }

  // Any of the 3 animated blocks can cancel idle/walk/crouch/parryCounter immediately on rising edge
  if (anyParryEdge && canAcceptAction(fighter) && fighter.y === 0) {
    const blockKind = resolveBlockKind(input) ?? 'parryMid';
    startMove(fighter, blockKind);
    return;
  }

  if (!canAcceptAction(fighter)) {
    return;
  }

  // Face opponent when neutral on ground
  if (fighter.y === 0) {
    fighter.facing = opponent.x >= fighter.x ? 1 : -1;
  }

  // Finisher (F) when enemy has 1 PV
  if (input.finisherPressed && opponent.hp === 1 && fighter.y === 0) {
    startMove(fighter, 'finisher');
    addCallout(state, fighter.x, 128, '¡REMATE!', '#F59E0B');
    return;
  }

  // Shove (E)
  if (input.shovePressed && fighter.y === 0) {
    startMove(fighter, 'shove');
    return;
  }

  // Airborne attacks
  if (fighter.y > 0) {
    if (input.attackPressed && input.crouch) {
      startMove(fighter, 'plunge');
      return;
    }
    if (input.attackPressed || input.highPressed) {
      startMove(fighter, 'high');
      return;
    }
    if (input.thrustPressed) {
      startMove(fighter, 'thrust');
      return;
    }
    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    fighter.vx = moveDir * PACE_SPEEDS[fighter.pace] * 0.85;
    return;
  }

  // Grounded Special & Directional Attacks
  if (input.heavyPressed || (input.attackPressed && input.shiftHeld)) {
    startMove(fighter, 'heavy');
    return;
  }

  if (input.highPressed || (input.thrustPressed && input.shiftHeld)) {
    startMove(fighter, 'high');
    return;
  }

  if (input.dodgePressed && input.crouch) {
    startMove(fighter, 'slide');
    spawnParticles(state, fighter.x, 8, 5, 'dust', '#94A3B8', -fighter.facing);
    spawnParticles(state, fighter.x, 42, 1, 'windStreak', '#E2E8F0', fighter.facing);
    return;
  }

  if (input.dodgePressed) {
    startMove(fighter, 'dodge');
    spawnParticles(state, fighter.x, 8, 4, 'dust', '#94A3B8', fighter.facing);
    spawnParticles(state, fighter.x, 82, 1, 'windStreak', '#E2E8F0', -fighter.facing);
    return;
  }

  if (input.attackPressed && input.crouch) {
    startMove(fighter, 'low');
    return;
  }

  if (input.attackPressed) {
    startMove(fighter, 'combo1');
    return;
  }

  if (input.thrustPressed) {
    startMove(fighter, 'thrust');
    return;
  }

  // Jump
  if (input.jumpPressed && fighter.y === 0) {
    fighter.vy = JUMP_VELOCITY;
    fighter.state = 'jump';
    fighter.stateTick = 0;
    spawnParticles(state, fighter.x, 8, 1, 'dust', '#94A3B8', 0, 'ground');
    return;
  }

  // Crouch
  if (input.crouch) {
    fighter.state = 'crouch';
    fighter.vx = 0;
    return;
  }

  // Horizontal movement
  const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (moveDir !== 0) {
    fighter.state = 'walk';
    fighter.vx = moveDir * PACE_SPEEDS[fighter.pace];
  } else {
    if (fighter.state !== 'parryCounter') {
      fighter.state = 'idle';
    }
    fighter.vx = 0;
  }
}

function computeAIInput(state: DuelState): InputSnapshot {
  const ai = state.enemy;
  const player = state.player;
  const input = emptyInput();

  const dx = player.x - ai.x;
  const dist = Math.abs(dx);
  const towardLeft = dx < 0;
  const moveToward = () => {
    if (towardLeft) input.left = true;
    else input.right = true;
  };
  const moveAway = () => {
    if (towardLeft) input.right = true;
    else input.left = true;
  };

  if (state.aiStyle === 'aggressive') input.paceSelect = 3;
  else if (state.aiStyle === 'balanced') input.paceSelect = dist > 230 ? 3 : 2;
  else input.paceSelect = dist > 260 ? 2 : 1;

  if (state.aiCooldownTicks > 0) {
    state.aiCooldownTicks -= 1;
    const idealDist = state.aiStyle === 'aggressive' ? 110 : state.aiStyle === 'defensive' ? 175 : 140;
    if (dist > idealDist + 28) moveToward();
    else if (state.aiStyle === 'defensive' && dist < 115) moveAway();
    return input;
  }

  const r = nextRand(state);

  // React to incoming player attack with height-matched block (High / Mid / Low) or dodge
  if (player.state === 'attack' && player.activeMove && dist < player.activeMove.reach + 26) {
    const pTick = player.stateTick;
    const dangerWindow = pTick >= Math.max(2, player.activeMove.startup - 5) && pTick <= player.activeMove.startup + 2;
    if (dangerWindow) {
      const parryChance = state.aiStyle === 'defensive' ? 0.64 : state.aiStyle === 'balanced' ? 0.38 : 0.18;
      const dodgeChance = state.aiStyle === 'defensive' ? 0.24 : 0.18;
      if (r < parryChance) {
        if (player.activeMove.height === 'high') input.parryHighPressed = true;
        else if (player.activeMove.height === 'low') input.parryLowPressed = true;
        else input.parryPressed = true;
        state.aiCooldownTicks = 16;
        return input;
      } else if (r < parryChance + dodgeChance) {
        input.dodgePressed = true;
        state.aiCooldownTicks = 18;
        return input;
      }
    }
  }

  if (player.hp === 1 && dist < 178 && r < 0.72) {
    input.finisherPressed = true;
    state.aiCooldownTicks = 26;
    return input;
  }

  if (ai.state === 'parryCounter' && dist < 192) {
    input.thrustPressed = true;
    state.aiCooldownTicks = 20;
    return input;
  }

  if (dist > 210) {
    moveToward();
    if (state.aiStyle === 'aggressive' && dist < 245 && r < 0.25) {
      input.crouch = true;
      input.dodgePressed = true;
      state.aiCooldownTicks = 22;
    } else {
      state.aiCooldownTicks = 8;
    }
    return input;
  }

  if (dist <= 105 && r < (state.aiStyle === 'aggressive' ? 0.34 : 0.22)) {
    input.shovePressed = true;
    state.aiCooldownTicks = 22;
    return input;
  }

  if (state.aiStyle === 'aggressive') {
    if (r < 0.42) input.attackPressed = true;
    else if (r < 0.65) input.thrustPressed = true;
    else if (r < 0.82) input.heavyPressed = true;
    else if (r < 0.92) {
      input.crouch = true;
      input.attackPressed = true;
    } else moveToward();
    state.aiCooldownTicks = 14 + Math.floor(nextRand(state) * 10);
  } else if (state.aiStyle === 'balanced') {
    if (r < 0.34) input.attackPressed = true;
    else if (r < 0.56) input.thrustPressed = true;
    else if (r < 0.68) input.highPressed = true;
    else if (r < 0.78) {
      input.crouch = true;
      input.attackPressed = true;
    } else if (r < 0.88) moveAway();
    else moveToward();
    state.aiCooldownTicks = 18 + Math.floor(nextRand(state) * 14);
  } else {
    if (dist < 165 && r < 0.32) input.thrustPressed = true;
    else if (dist < 145 && r < 0.5) input.attackPressed = true;
    else if (dist < 120 && r < 0.72) input.dodgePressed = true;
    else if (r < 0.84) moveAway();
    else input.crouch = true;
    state.aiCooldownTicks = 20 + Math.floor(nextRand(state) * 16);
  }

  return input;
}

function advanceFighterPhysics(state: DuelState, fighter: Fighter) {
  fighter.stateTick += 1;
  if (fighter.invulnTicks > 0) fighter.invulnTicks -= 1;
  if (fighter.flashTicks > 0) fighter.flashTicks -= 1;
  if (fighter.landingSquashTicks > 0) fighter.landingSquashTicks -= 1;

  if (fighter.parryWindowTicks > 0) {
    fighter.parryWindowTicks -= 1;
  }

  // Kick up anime stone dust puffs while sprinting or sliding
  if (fighter.y === 0 && fighter.state === 'walk' && fighter.pace === 3 && state.tick % 9 === 0) {
    spawnParticles(state, fighter.x - fighter.facing * 24, 8, 1, 'dust', 'rgba(203, 213, 225, 0.7)', -fighter.facing);
  } else if (fighter.y === 0 && fighter.state === 'slide' && state.tick % 5 === 0) {
    spawnParticles(state, fighter.x - fighter.facing * 24, 8, 1, 'dust', 'rgba(226, 232, 240, 0.8)', -fighter.facing);
  }

  if (fighter.y > 0 || fighter.vy !== 0) {
    fighter.y += fighter.vy;
    fighter.vy -= GRAVITY;
    if (fighter.y <= 0) {
      fighter.y = 0;
      fighter.vy = 0;
      fighter.landingSquashTicks = 7;
      if (fighter.state === 'jump') {
        fighter.state = 'idle';
        fighter.stateTick = 0;
        spawnParticles(state, fighter.x, 8, 1, 'dust', '#94A3B8', 0, 'ground');
      } else if (fighter.state === 'attack' && fighter.activeMove?.kind === 'plunge') {
        fighter.vx = 0;
        spawnParticles(state, fighter.x, 8, 1, 'dust', '#94A3B8', 0, 'ground');
        spawnParticles(state, fighter.x, 4, 1, 'shockwave', 'rgba(251, 191, 36, 0.75)', 0, fighter.character === 'demon' ? 'enemy' : 'player');
      }
    }
  }

  fighter.x += fighter.vx;
  if (
    fighter.state === 'hitstun' ||
    fighter.state === 'guardBroken' ||
    fighter.state === 'dodge' ||
    fighter.state === 'slide' ||
    fighter.state === 'attack' ||
    fighter.state === 'shove' ||
    fighter.state === 'ko'
  ) {
    fighter.vx *= 0.86;
  }

  fighter.x = Math.max(ARENA_LEFT_BOUND, Math.min(ARENA_RIGHT_BOUND, fighter.x));

  if (fighter.state === 'hitstun' || fighter.state === 'guardBroken') {
    if (fighter.stunTicks > 0) {
      fighter.stunTicks -= 1;
    }
    if (fighter.stunTicks <= 0) {
      fighter.state = 'idle';
      fighter.stateTick = 0;
      fighter.activeMove = null;
    }
  } else if (fighter.state === 'parryCounter') {
    if (fighter.stateTick >= 20) {
      fighter.state = 'idle';
      fighter.stateTick = 0;
    }
  } else if (fighter.activeMove) {
    const m = fighter.activeMove;
    const total = m.startup + m.active + m.recovery;

    if ((m.kind === 'parryHigh' || m.kind === 'parryMid' || m.kind === 'parryLow') && fighter.stateTick >= m.active + m.recovery) {
      fighter.activeMove = null;
      fighter.state = 'idle';
      fighter.stateTick = 0;
    } else if (fighter.state === 'attack' && fighter.stateTick === m.startup) {
      fighter.vx = fighter.facing * m.lungeSpeed;
    } else if (
      fighter.comboQueued &&
      fighter.stateTick >= m.startup + m.active + 2 &&
      (m.kind === 'combo1' || m.kind === 'combo2')
    ) {
      const nextKind = m.kind === 'combo1' ? 'combo2' : 'combo3';
      startMove(fighter, nextKind);
    } else if (fighter.stateTick >= total) {
      fighter.activeMove = null;
      fighter.state = fighter.y > 0 ? 'jump' : 'idle';
      fighter.stateTick = 0;
      fighter.comboStep = 0;
    }
  }
}

function doesBlockMatchAttack(blockHeight: BlockHeight, attackHeight: 'high' | 'mid' | 'low'): boolean {
  if (blockHeight === 'high') return attackHeight === 'high' || attackHeight === 'mid';
  if (blockHeight === 'low') return attackHeight === 'low' || attackHeight === 'mid';
  // Mid block catches mid attacks cleanly and high pokes
  return attackHeight === 'mid' || attackHeight === 'high';
}

function resolveCombatInteractions(state: DuelState) {
  const pairs: Array<[Fighter, Fighter]> = [
    [state.player, state.enemy],
    [state.enemy, state.player],
  ];

  const overlapDist = Math.abs(state.player.x - state.enemy.x);
  const passingThrough =
    state.player.state === 'dodge' ||
    state.player.state === 'slide' ||
    state.enemy.state === 'dodge' ||
    state.enemy.state === 'slide';
  if (!passingThrough && overlapDist < 54 && state.player.y < 60 && state.enemy.y < 60) {
    const push = (54 - overlapDist) * 0.5;
    if (state.player.x <= state.enemy.x) {
      state.player.x = Math.max(ARENA_LEFT_BOUND, state.player.x - push);
      state.enemy.x = Math.min(ARENA_RIGHT_BOUND, state.enemy.x + push);
    } else {
      state.player.x = Math.min(ARENA_RIGHT_BOUND, state.player.x + push);
      state.enemy.x = Math.max(ARENA_LEFT_BOUND, state.enemy.x - push);
    }
  }

  for (const [attacker, defender] of pairs) {
    if (!attacker.activeMove || attacker.moveHitApplied) continue;
    if (attacker.state !== 'attack' && attacker.state !== 'shove') continue;
    if (defender.state === 'ko') continue;

    const m = attacker.activeMove;
    const inActiveWindow =
      attacker.stateTick >= m.startup && attacker.stateTick < m.startup + m.active;
    if (!inActiveWindow) continue;

    const dx = (defender.x - attacker.x) * attacker.facing;
    if (dx < -24 || dx > m.reach) continue;

    if (m.height === 'high' && (defender.state === 'crouch' || defender.state === 'slide') && defender.y === 0) {
      continue;
    }
    if (m.height === 'low' && defender.y > 26) {
      continue;
    }
    if (m.height === 'mid' && defender.state === 'slide' && defender.invulnTicks > 0) {
      continue;
    }
    if (defender.invulnTicks > 0 && !m.unblockable) {
      continue;
    }
    if (Math.abs(attacker.y - defender.y) > 92 && m.kind !== 'high' && m.kind !== 'plunge') {
      continue;
    }

    attacker.moveHitApplied = true;

    // 3-Height Precision Block / Parry check!
    if (
      !m.unblockable &&
      defender.state === 'parry' &&
      defender.parryWindowTicks > 0 &&
      defender.facing !== attacker.facing &&
      doesBlockMatchAttack(defender.parryHeight, m.height)
    ) {
      defender.parriesLanded += 1;
      defender.parryWindowTicks = 0;
      defender.activeMove = null;
      defender.state = 'parryCounter';
      defender.stateTick = 0;
      const blockLabel =
        defender.parryHeight === 'high'
          ? '¡BLOQUEO ALTO!'
          : defender.parryHeight === 'low'
            ? '¡BLOQUEO BAJO!'
            : '¡BLOQUEO MEDIO!';
      defender.lastActionLabel = blockLabel;

      attacker.activeMove = null;
      attacker.state = 'guardBroken';
      attacker.stateTick = 0;
      attacker.stunTicks = 20;
      attacker.vx = -attacker.facing * 5.2;

      state.hitstopTicks = 7;
      state.cameraShake = 7;
      arenaAudio.playParry();
      const contactX = (attacker.x + defender.x) * 0.5;
      const contactY = defender.parryHeight === 'high' ? 132 : defender.parryHeight === 'low' ? 52 : 96;
      const parryVariant = defender.character === 'demon' ? 'enemy' : 'player';
      spawnParticles(state, contactX, contactY, 1, 'parryRing', '#FDE68A', 0, parryVariant);
      spawnParticles(state, contactX, contactY, 1, 'starFlare', '#FFFFFF', 0, parryVariant);
      spawnParticles(state, contactX, contactY, 1, 'spark', '#FBBF24', -attacker.facing, parryVariant);
      addCallout(state, defender.x, 142, blockLabel, '#FBBF24');
      continue;
    }

    if (m.kind === 'shove') {
      defender.activeMove = null;
      defender.state = 'guardBroken';
      defender.stateTick = 0;
      defender.stunTicks = m.hitstun;
      defender.vx = attacker.facing * 11.5;
      state.hitstopTicks = 4;
      state.cameraShake = 5;
      arenaAudio.playShove();
      spawnParticles(state, defender.x, 10, 1, 'dust', '#CBD5E1', attacker.facing, 'ground');
      spawnParticles(state, defender.x, 4, 1, 'shockwave', 'rgba(203, 213, 225, 0.7)', 0);
      spawnParticles(state, defender.x, 86, 1, 'windStreak', '#E2E8F0', attacker.facing);
      addCallout(state, defender.x, 125, 'EMPUJÓN', '#CBD5E1');
      continue;
    }

    const dmg = m.kind === 'finisher' ? Math.max(defender.hp, 1) : m.damage;
    defender.hp = Math.max(0, defender.hp - dmg);
    attacker.hitsLanded += 1;
    defender.flashTicks = 8;
    defender.activeMove = null;
    defender.vx = attacker.facing * (m.knockback * 0.14);

    const attackerVariant = attacker.character === 'demon' ? 'enemy' : 'player';
    const hitY = m.height === 'high' ? 124 : m.height === 'low' ? 52 : 92;

    if (defender.hp <= 0) {
      defender.state = 'ko';
      defender.stateTick = 0;
      defender.stunTicks = 0;
      state.hitstopTicks = m.kind === 'finisher' ? 12 : 9;
      state.cameraShake = m.kind === 'finisher' ? 14 : 10;
      if (m.kind === 'finisher') {
        arenaAudio.playFinisher();
        addCallout(state, defender.x, 145, '¡REMATE MORTAL!', '#EF4444');
      } else {
        arenaAudio.playHit(true);
      }
      arenaAudio.playOutcome(attacker.id === 'player');
      spawnParticles(state, defender.x, hitY, 18, 'blood', '#EF4444', attacker.facing, attackerVariant);
      spawnParticles(state, defender.x, hitY, 1, 'hitBurst', '#FBBF24', attacker.facing, attackerVariant);
      spawnParticles(state, defender.x, hitY, 1, 'spark', '#FBBF24', attacker.facing, attackerVariant);
      spawnParticles(state, defender.x, hitY, 1, 'starFlare', '#FDE68A', 0, attackerVariant);
      spawnParticles(state, defender.x, 4, 1, 'shockwave', 'rgba(239, 68, 68, 0.8)', 0, attackerVariant);
      state.winner = attacker.id;
      state.finishReason = m.kind === 'finisher' ? 'Remate en el Claustro' : 'Duelo Decidido';
    } else {
      defender.state = 'hitstun';
      defender.stateTick = 0;
      defender.stunTicks = m.hitstun;
      state.hitstopTicks = m.damage >= 2 ? 7 : 4;
      state.cameraShake = m.damage >= 2 ? 9 : 5;
      arenaAudio.playHit(m.damage >= 2);
      spawnParticles(state, defender.x, hitY, m.damage >= 2 ? 14 : 8, 'blood', '#DC2626', attacker.facing, attackerVariant);
      spawnParticles(state, defender.x, hitY, 1, 'hitBurst', '#FBBF24', attacker.facing, attackerVariant);
      spawnParticles(state, defender.x, hitY, 1, 'spark', '#FDE68A', attacker.facing, attackerVariant);
      if (m.damage >= 2) {
        spawnParticles(state, defender.x, hitY, 1, 'starFlare', '#FBBF24', 0, attackerVariant);
        spawnParticles(state, defender.x, 4, 1, 'shockwave', 'rgba(245, 158, 11, 0.75)', 0, attackerVariant);
        addCallout(state, defender.x, 134, '-2 PV', '#F87171');
      }
    }
  }
}

export function stepDuel(state: DuelState, playerInput: InputSnapshot, useAI = true): void {
  if (state.winner) {
    updateEffects(state);
    return;
  }

  state.tick += 1;

  if (state.hitstopTicks > 0) {
    state.hitstopTicks -= 1;
    state.cameraShake *= 0.85;
    updateEffects(state);
    return;
  }

  state.cameraShake *= 0.82;

  const aiInput = useAI ? computeAIInput(state) : emptyInput();

  applyFighterInputs(state, state.player, state.enemy, playerInput);
  applyFighterInputs(state, state.enemy, state.player, aiInput);

  advanceFighterPhysics(state, state.player);
  advanceFighterPhysics(state, state.enemy);

  resolveCombatInteractions(state);
  updateEffects(state);
}

function updateEffects(state: DuelState) {
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.92;
    p.vy *= 0.92;
    if (p.y < 0) {
      p.y = 0;
      p.vy = 0;
    }
    p.life -= 1;
    if (p.life <= 0) {
      state.particles.splice(i, 1);
    }
  }

  for (let i = state.callouts.length - 1; i >= 0; i--) {
    const c = state.callouts[i];
    c.y += 0.65;
    c.life -= 1;
    if (c.life <= 0) {
      state.callouts.splice(i, 1);
    }
  }
}
