export type AIStyle = 'balanced' | 'aggressive' | 'defensive';

export type Pace = 1 | 2 | 3;

export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'ROUND_SUMMARY';

export type BlockHeight = 'high' | 'mid' | 'low';

export type CharacterId = 'knight' | 'demon' | 'barbarian' | 'princess';

export type FighterState =
  | 'idle'
  | 'walk'
  | 'crouch'
  | 'jump'
  | 'attack'
  | 'parry'
  | 'parryCounter'
  | 'dodge'
  | 'slide'
  | 'shove'
  | 'hitstun'
  | 'guardBroken'
  | 'ko';

export type MoveKind =
  | 'combo1'
  | 'combo2'
  | 'combo3'
  | 'thrust'
  | 'heavy'
  | 'high'
  | 'low'
  | 'plunge'
  | 'dodge'
  | 'slide'
  | 'shove'
  | 'finisher'
  | 'parryHigh'
  | 'parryMid'
  | 'parryLow';

export interface MoveSpec {
  kind: MoveKind;
  label: string;
  startup: number;
  active: number;
  recovery: number;
  reach: number;
  damage: number;
  lungeSpeed: number;
  knockback: number;
  hitstun: number;
  height: 'high' | 'mid' | 'low';
  unblockable?: boolean;
}

export interface InputSnapshot {
  left: boolean;
  right: boolean;
  crouch: boolean;
  jumpPressed: boolean;
  attackPressed: boolean;
  parryPressed: boolean;
  parryHighPressed: boolean;
  parryLowPressed: boolean;
  parryHeld: boolean;
  thrustPressed: boolean;
  dodgePressed: boolean;
  shovePressed: boolean;
  finisherPressed: boolean;
  heavyPressed: boolean;
  highPressed: boolean;
  shiftHeld: boolean;
  paceSelect?: Pace;
}

export interface Fighter {
  id: 'player' | 'enemy';
  character: CharacterId;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  pace: Pace;
  state: FighterState;
  stateTick: number;
  activeMove: MoveSpec | null;
  moveHitApplied: boolean;
  comboQueued: boolean;
  comboStep: 0 | 1 | 2 | 3;
  parryHeight: BlockHeight;
  parryWindowTicks: number;
  parryArmCount: number;
  prevParryHeld: boolean;
  invulnTicks: number;
  stunTicks: number;
  flashTicks: number;
  landingSquashTicks: number;
  lastActionLabel: string;
  attacksThrown: number;
  parriesLanded: number;
  hitsLanded: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  dir?: number;
  angle?: number;
  variant?: 'player' | 'enemy' | 'ground';
  kind:
    | 'spark'
    | 'blood'
    | 'dust'
    | 'parryRing'
    | 'shockwave'
    | 'starFlare'
    | 'hitBurst'
    | 'windStreak';
}

export interface FloatingCallout {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface DuelState {
  tick: number;
  aiStyle: AIStyle;
  playerCharacter: CharacterId;
  enemyCharacter: CharacterId;
  player: Fighter;
  enemy: Fighter;
  hitstopTicks: number;
  cameraShake: number;
  particles: Particle[];
  callouts: FloatingCallout[];
  nextCalloutId: number;
  winner: 'player' | 'enemy' | null;
  finishReason: string | null;
  aiCooldownTicks: number;
  rngState: number;
}

export interface GameOptions {
  muted: boolean;
  volume: number;
  touchMode: 'auto' | 'always' | 'off';
  showHitboxes: boolean;
  customAtlasNames: string[];
}
