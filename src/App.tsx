import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Settings, Shield, Swords } from 'lucide-react';
import { OptionsModal } from './components/OptionsModal';
import { TouchControls, type VirtualButtonId } from './components/TouchControls';
import { arenaAudio } from './game/audio';
import { CHARACTER_NAMES, createDuelState, emptyInput, stepDuel } from './game/engine';
import { CANVAS_HEIGHT, CANVAS_WIDTH, preloadBackdrop, renderArena } from './game/renderer';
import { getSpriteBank, preloadSpriteSheets } from './game/sprites';
import type { AIStyle, CharacterId, DuelState, GameOptions, GamePhase, InputSnapshot, Pace } from './game/types';

const KNIGHT_PORTRAIT_URL = '/assets/aistudio/Caballero_medieval_con_capa_burdeos_y_espada_334cdc4c.png';

const ROSTER: Array<{ id: CharacterId; label: string; weapon: string }> = [
  { id: 'knight', label: 'Caballero', weapon: 'Espada' },
  { id: 'barbarian', label: 'Bárbaro', weapon: 'Gran Hacha' },
  { id: 'princess', label: 'Princesa', weapon: 'Espada Real' },
  { id: 'demon', label: 'Demoníaco', weapon: 'Mandoble' },
];

const AI_STYLES: Array<{ id: AIStyle; label: string; desc: string }> = [
  { id: 'balanced', label: 'Equilibrado', desc: 'Alterna distancia, estocadas y paradas medidas.' },
  { id: 'aggressive', label: 'Agresivo', desc: 'Presión constante en carrera, combos y empujones.' },
  { id: 'defensive', label: 'Defensivo', desc: 'Mantiene guardia, busca parada de precisión y contraataca.' },
];

const PACE_LABELS: Record<Pace, string> = {
  1: 'Paso (1)',
  2: 'Trote (2)',
  3: 'Carrera (3)',
};

interface HudSnapshot {
  playerHp: number;
  playerMaxHp: number;
  enemyHp: number;
  enemyMaxHp: number;
  pace: Pace;
  ticks: number;
  winner: 'player' | 'enemy' | null;
  finishReason: string | null;
  playerParries: number;
  playerHits: number;
  enemyParries: number;
  enemyHits: number;
}

function snapshotFromDuel(d: DuelState): HudSnapshot {
  return {
    playerHp: d.player.hp,
    playerMaxHp: d.player.maxHp,
    enemyHp: d.enemy.hp,
    enemyMaxHp: d.enemy.maxHp,
    pace: d.player.pace,
    ticks: d.tick,
    winner: d.winner,
    finishReason: d.finishReason,
    playerParries: d.player.parriesLanded,
    playerHits: d.player.hitsLanded,
    enemyParries: d.enemy.parriesLanded,
    enemyHits: d.enemy.hitsLanded,
  };
}

export function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [aiStyle, setAiStyle] = useState<AIStyle>('balanced');
  const [playerChar, setPlayerChar] = useState<CharacterId>('princess');
  const [enemyChar, setEnemyChar] = useState<CharacterId>('demon');
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [isTouchViewport, setIsTouchViewport] = useState(false);
  const [options, setOptions] = useState<GameOptions>({
    muted: false,
    volume: 0.65,
    touchMode: 'auto',
    showHitboxes: false,
    customAtlasNames: [],
  });

  const duelRef = useRef<DuelState>(createDuelState('balanced', 47, 'princess', 'demon'));
  const [hud, setHud] = useState<HudSnapshot>(() => snapshotFromDuel(duelRef.current));

  const [rivalPortraitUrl, setRivalPortraitUrl] = useState<string | null>(null);
  const [barbarianPortraitUrl, setBarbarianPortraitUrl] = useState<string | null>(null);
  const [princessPortraitUrl, setPrincessPortraitUrl] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysDownRef = useRef<Set<string>>(new Set());
  const edgePressesRef = useRef<{
    jump: boolean;
    attack: boolean;
    parry: boolean;
    parryHigh: boolean;
    parryLow: boolean;
    thrust: boolean;
    dodge: boolean;
    shove: boolean;
    finisher: boolean;
    heavy: boolean;
    high: boolean;
    pace?: Pace;
  }>({
    jump: false,
    attack: false,
    parry: false,
    parryHigh: false,
    parryLow: false,
    thrust: false,
    dodge: false,
    shove: false,
    finisher: false,
    heavy: false,
    high: false,
  });

  const virtualHeldRef = useRef<Set<VirtualButtonId>>(new Set());
  const prevVirtualRef = useRef<Set<VirtualButtonId>>(new Set());

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderArena(ctx, duelRef.current, options.showHitboxes);
  }, [options.showHitboxes]);

  useEffect(() => {
    let active = true;
    preloadBackdrop(() => {
      if (active) drawFrame();
    });
    void preloadSpriteSheets().then(() => {
      if (!active) return;
      const bank = getSpriteBank();
      if (bank.rivalPortraitDataUrl) {
        setRivalPortraitUrl(bank.rivalPortraitDataUrl);
      }
      if (bank.barbarianPortraitDataUrl) {
        setBarbarianPortraitUrl(bank.barbarianPortraitDataUrl);
      }
      if (bank.princessPortraitDataUrl) {
        setPrincessPortraitUrl(bank.princessPortraitDataUrl);
      }
      drawFrame();
    });
    return () => {
      active = false;
    };
  }, [drawFrame]);

  useEffect(() => {
    if (phase === 'TITLE_MENU') {
      duelRef.current = createDuelState(aiStyle, 47, playerChar, enemyChar);
      setHud(snapshotFromDuel(duelRef.current));
      drawFrame();
    }
  }, [phase, aiStyle, playerChar, enemyChar, drawFrame]);

  useEffect(() => {
    arenaAudio.setConfig(options.muted, options.volume);
  }, [options.muted, options.volume]);

  useEffect(() => {
    const detectTouch = () => {
      const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      const narrow = window.innerWidth < 1024;
      setIsTouchViewport(coarse || narrow);
    };
    detectTouch();
    window.addEventListener('resize', detectTouch);
    return () => window.removeEventListener('resize', detectTouch);
  }, []);

  const getPortraitForCharacter = useCallback(
    (charId: CharacterId): string | null => {
      if (charId === 'knight') return KNIGHT_PORTRAIT_URL;
      if (charId === 'barbarian') return barbarianPortraitUrl;
      if (charId === 'princess') return princessPortraitUrl;
      return rivalPortraitUrl;
    },
    [barbarianPortraitUrl, princessPortraitUrl, rivalPortraitUrl]
  );

  const startNewDuel = useCallback(
    (style: AIStyle = aiStyle, pChar: CharacterId = playerChar, eChar: CharacterId = enemyChar) => {
      const seed = (Date.now() & 0xffff) || 47;
      duelRef.current = createDuelState(style, seed, pChar, eChar);
      keysDownRef.current.clear();
      virtualHeldRef.current.clear();
      prevVirtualRef.current.clear();
      setHud(snapshotFromDuel(duelRef.current));
      setPhase('PLAYING');
      requestAnimationFrame(drawFrame);
    },
    [aiStyle, playerChar, enemyChar, drawFrame]
  );

  const togglePause = useCallback(() => {
    setPhase((prev) => {
      if (prev === 'PLAYING') return 'PAUSED';
      if (prev === 'PAUSED') return 'PLAYING';
      return prev;
    });
  }, []);

  // Keyboard handlers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (optionsOpen) {
        if (e.code === 'Escape') setOptionsOpen(false);
        return;
      }

      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (phase === 'PLAYING' || phase === 'PAUSED') {
          e.preventDefault();
          togglePause();
        }
        return;
      }

      if (phase !== 'PLAYING') return;

      const gameCodes = [
        'KeyA',
        'KeyD',
        'KeyS',
        'ArrowLeft',
        'ArrowRight',
        'ArrowDown',
        'Space',
        'KeyJ',
        'KeyK',
        'KeyI',
        'KeyL',
        'KeyE',
        'KeyF',
        'Digit1',
        'Digit2',
        'Digit3',
      ];
      if (gameCodes.includes(e.code)) {
        e.preventDefault();
      }

      const isRepeat = e.repeat || keysDownRef.current.has(e.code);
      keysDownRef.current.add(e.code);
      if (isRepeat) return;

      const shift = e.shiftKey || keysDownRef.current.has('ShiftLeft') || keysDownRef.current.has('ShiftRight');
      const edge = edgePressesRef.current;

      if (e.code === 'Space') edge.jump = true;
      else if (e.code === 'KeyJ') {
        if (shift) edge.heavy = true;
        else edge.attack = true;
      } else if (e.code === 'KeyK') {
        const crouching = keysDownRef.current.has('KeyS') || keysDownRef.current.has('ArrowDown');
        if (shift) edge.parryHigh = true;
        else if (crouching) edge.parryLow = true;
        else edge.parry = true;
      } else if (e.code === 'KeyI') {
        if (shift) edge.high = true;
        else edge.thrust = true;
      } else if (e.code === 'KeyL') {
        edge.dodge = true;
      } else if (e.code === 'KeyE') {
        edge.shove = true;
      } else if (e.code === 'KeyF') {
        edge.finisher = true;
      } else if (e.code === 'Digit1') {
        edge.pace = 1;
      } else if (e.code === 'Digit2') {
        edge.pace = 2;
      } else if (e.code === 'Digit3') {
        edge.pace = 3;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysDownRef.current.delete(e.code);
    };

    const onBlur = () => {
      keysDownRef.current.clear();
      virtualHeldRef.current.clear();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [optionsOpen, phase, togglePause]);

  // Touch state handler
  const handleTouchStateChange = useCallback((active: Set<VirtualButtonId>) => {
    const prev = prevVirtualRef.current;
    const edge = edgePressesRef.current;
    for (const btn of active) {
      if (!prev.has(btn)) {
        if (btn === 'jump') edge.jump = true;
        else if (btn === 'attack') edge.attack = true;
        else if (btn === 'parry') edge.parry = true;
        else if (btn === 'parryHigh') edge.parryHigh = true;
        else if (btn === 'parryLow') edge.parryLow = true;
        else if (btn === 'thrust') edge.thrust = true;
        else if (btn === 'dodge') edge.dodge = true;
        else if (btn === 'shove') edge.shove = true;
        else if (btn === 'heavy') edge.heavy = true;
        else if (btn === 'high') edge.high = true;
        else if (btn === 'finisher') edge.finisher = true;
      }
    }
    prevVirtualRef.current = new Set(active);
    virtualHeldRef.current = new Set(active);
  }, []);

  const handleToggleTouchPace = useCallback(() => {
    const cur = duelRef.current.player.pace;
    const next: Pace = cur === 1 ? 2 : cur === 2 ? 3 : 1;
    edgePressesRef.current.pace = next;
  }, []);

  // Main 60Hz Simulation & Render Loop
  useEffect(() => {
    drawFrame();
    if (phase !== 'PLAYING') return;

    let rafId = 0;
    let lastTime = performance.now();
    let accumulator = 0;
    const FIXED_DT = 1000 / 60;
    let summaryDelay = 0;

    const consumeInput = (): InputSnapshot => {
      const k = keysDownRef.current;
      const v = virtualHeldRef.current;
      const e = edgePressesRef.current;

      const snap: InputSnapshot = {
        ...emptyInput(),
        left: k.has('KeyA') || k.has('ArrowLeft') || v.has('left'),
        right: k.has('KeyD') || k.has('ArrowRight') || v.has('right'),
        crouch: k.has('KeyS') || k.has('ArrowDown') || v.has('crouch'),
        shiftHeld: k.has('ShiftLeft') || k.has('ShiftRight'),
        parryHeld: k.has('KeyK') || v.has('parry') || v.has('parryHigh') || v.has('parryLow'),
        jumpPressed: e.jump,
        attackPressed: e.attack,
        parryPressed: e.parry,
        parryHighPressed: e.parryHigh,
        parryLowPressed: e.parryLow,
        thrustPressed: e.thrust,
        dodgePressed: e.dodge,
        shovePressed: e.shove,
        finisherPressed: e.finisher,
        heavyPressed: e.heavy,
        highPressed: e.high,
        paceSelect: e.pace,
      };

      e.jump = false;
      e.attack = false;
      e.parry = false;
      e.parryHigh = false;
      e.parryLow = false;
      e.thrust = false;
      e.dodge = false;
      e.shove = false;
      e.finisher = false;
      e.heavy = false;
      e.high = false;
      e.pace = undefined;

      return snap;
    };

    const loop = (now: number) => {
      const dt = Math.min(64, now - lastTime);
      lastTime = now;
      accumulator += dt;

      let stepped = false;
      while (accumulator >= FIXED_DT) {
        const input = consumeInput();
        stepDuel(duelRef.current, input, true);
        accumulator -= FIXED_DT;
        stepped = true;

        if (duelRef.current.winner) {
          summaryDelay += 1;
        }
      }

      if (stepped) {
        setHud(snapshotFromDuel(duelRef.current));
        if (duelRef.current.winner && summaryDelay >= 42) {
          setPhase('ROUND_SUMMARY');
        }
      }

      drawFrame();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [phase, drawFrame]);

  const showTouchControls =
    phase === 'PLAYING' &&
    (options.touchMode === 'always' || (options.touchMode === 'auto' && isTouchViewport));

  const rivalStyleLabel = AI_STYLES.find((s) => s.id === aiStyle)?.label ?? 'Equilibrado';
  const durationSec = (hud.ticks / 60).toFixed(1);

  return (
    <div className="min-h-screen w-full bg-[#0B0E14] text-slate-100 flex flex-col overflow-x-hidden">
      {/* Compact Header */}
      <header className="w-full border-b border-slate-800/80 bg-[#0F131C]/95 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Swords className="w-5 h-5 text-amber-500 shrink-0" />
          <span className="font-display text-base sm:text-lg font-bold tracking-wide text-slate-100 whitespace-nowrap truncate">
            Bestial Arena
          </span>
          <span className="hidden sm:inline text-xs text-slate-400 whitespace-nowrap">
            · El Claustro Olvidado
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {(phase === 'PLAYING' || phase === 'PAUSED') && (
            <button
              type="button"
              onClick={togglePause}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              {phase === 'PAUSED' ? <Play className="w-3.5 h-3.5 text-amber-400" /> : <Pause className="w-3.5 h-3.5" />}
              {phase === 'PAUSED' ? 'Reanudar' : 'Pausa'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setOptionsOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
          >
            <Settings className="w-3.5 h-3.5 text-slate-300" />
            Opciones
          </button>
        </div>
      </header>

      {/* Main Arena Stage */}
      <main className="flex-1 flex flex-col items-center justify-center px-2 sm:px-6 py-3 sm:py-5">
        <div className="w-full max-w-[1120px] flex flex-col gap-2.5">
          {/* Combat HUD (visible during duel / pause / summary) */}
          {phase !== 'TITLE_MENU' && (
            <section
              aria-label="Marcador del duelo"
              className="w-full rounded-xl bg-[#131823] border border-slate-800 px-3 sm:px-5 py-3 grid grid-cols-1 sm:grid-cols-3 items-center gap-3"
            >
              {/* Player Health */}
              <div className="flex items-center gap-3">
                {getPortraitForCharacter(playerChar) ? (
                  <img
                    src={getPortraitForCharacter(playerChar)!}
                    alt={CHARACTER_NAMES[playerChar]}
                    className="w-10 h-10 rounded-lg object-cover object-top border border-amber-500/60 bg-slate-900 shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg border border-amber-500/60 bg-slate-900 shrink-0" />
                )}
                <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-amber-300 truncate">{CHARACTER_NAMES[playerChar]}</span>
                    <span className="font-mono tabular-nums text-slate-300 whitespace-nowrap">
                      {hud.playerHp}/{hud.playerMaxHp} PV · {PACE_LABELS[hud.pace]}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5" aria-label={`Salud del jugador: ${hud.playerHp} de ${hud.playerMaxHp}`}>
                    {Array.from({ length: hud.playerMaxHp }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-2.5 rounded-sm transition-colors ${
                          idx < hud.playerHp ? 'bg-amber-500' : 'bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Center Match Info */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="text-xs text-slate-400">
                  IA: <span className="text-slate-200 font-medium">{rivalStyleLabel}</span> ·{' '}
                  <span className="font-mono tabular-nums">{durationSec}s</span>
                </div>
                {hud.enemyHp === 1 && !hud.winner && (
                  <div className="mt-1 text-xs font-semibold text-red-400">
                    Rival en 1 PV · Pulsa F para Remate
                  </div>
                )}
              </div>

              {/* Enemy Health */}
              <div className="flex items-center gap-3">
                <div className="flex-1 flex flex-col gap-1.5 min-w-0">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-mono tabular-nums text-slate-300 whitespace-nowrap">
                      {hud.enemyHp}/{hud.enemyMaxHp} PV
                    </span>
                    <span className="font-semibold text-red-400 truncate">{CHARACTER_NAMES[enemyChar]}</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5" aria-label={`Salud del rival: ${hud.enemyHp} de ${hud.enemyMaxHp}`}>
                    {Array.from({ length: hud.enemyMaxHp }).map((_, idx) => {
                      const filled = idx >= hud.enemyMaxHp - hud.enemyHp;
                      return (
                        <div
                          key={idx}
                          className={`h-2.5 rounded-sm transition-colors ${
                            filled ? 'bg-red-600' : 'bg-slate-800'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
                {getPortraitForCharacter(enemyChar) ? (
                  <img
                    src={getPortraitForCharacter(enemyChar)!}
                    alt={CHARACTER_NAMES[enemyChar]}
                    className="w-10 h-10 rounded-lg object-cover object-top border border-red-500/60 bg-slate-900 shrink-0 -scale-x-100"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg border border-red-500/60 bg-slate-900 shrink-0" />
                )}
              </div>
            </section>
          )}

          {/* Canvas Viewport + Overlays */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800 bg-[#0B0E14] shadow-2xl">
            <canvas
              ref={canvasRef}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              className="w-full h-full block"
            />

            {/* Title Menu Overlay */}
            {phase === 'TITLE_MENU' && (
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/95 via-[#0B0E14]/75 to-[#0B0E14]/65 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
                <div className="w-full max-w-4xl rounded-xl bg-[#131924]/95 border border-slate-700/80 p-5 sm:p-6 shadow-2xl flex flex-col md:flex-row gap-5 items-center">
                  <div className="hidden md:flex w-44 shrink-0 flex-col items-center gap-2">
                    <div className="w-44 h-64 rounded-lg overflow-hidden bg-gradient-to-b from-slate-800/70 to-[#0B0E14] border border-slate-700/70 flex items-end justify-center p-1">
                      {getPortraitForCharacter(playerChar) ? (
                        <img
                          src={getPortraitForCharacter(playerChar)!}
                          alt={CHARACTER_NAMES[playerChar]}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="w-full h-full" />
                      )}
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-semibold text-amber-300">{CHARACTER_NAMES[playerChar]}</div>
                      <div className="text-[11px] text-slate-400">
                        vs {CHARACTER_NAMES[enemyChar]}
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-amber-400 font-medium tracking-wide">
                      Edición independiente 1P contra IA · 5 PV
                    </div>
                    <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-100 leading-tight">
                      Bestial Arena 0.1
                    </h1>
                    <p className="mt-1 text-xs sm:text-sm text-slate-300">
                      El Claustro Olvidado — elige luchador, rival y estilo de combate con 3 bloqueos animados y remate final.
                    </p>

                    {/* Character Selection (Player & Rival) */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs font-semibold text-amber-300 mb-1.5">Tu luchador</div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {ROSTER.map((ch) => {
                            const selected = playerChar === ch.id;
                            const thumb = getPortraitForCharacter(ch.id);
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => setPlayerChar(ch.id)}
                                className={`p-2 rounded-lg border text-left transition-colors flex items-center gap-2 ${
                                  selected
                                    ? 'bg-amber-600/20 border-amber-500 text-slate-100'
                                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                }`}
                              >
                                {thumb ? (
                                  <img
                                    src={thumb}
                                    alt={ch.label}
                                    className="w-7 h-7 rounded object-cover object-top bg-slate-950 shrink-0"
                                  />
                                ) : (
                                  <div className="w-7 h-7 rounded bg-slate-800 shrink-0" />
                                )}
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold truncate">{ch.label}</div>
                                  <div className="text-[10px] text-slate-400 truncate">{ch.weapon}</div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-red-400 mb-1.5">Rival IA</div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {ROSTER.map((ch) => {
                            const selected = enemyChar === ch.id;
                            const thumb = getPortraitForCharacter(ch.id);
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => setEnemyChar(ch.id)}
                                className={`p-2 rounded-lg border text-left transition-colors flex items-center gap-2 ${
                                  selected
                                    ? 'bg-red-600/20 border-red-500 text-slate-100'
                                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                                }`}
                              >
                                {thumb ? (
                                  <img
                                    src={thumb}
                                    alt={ch.label}
                                    className="w-7 h-7 rounded object-cover object-top bg-slate-950 shrink-0 -scale-x-100"
                                  />
                                ) : (
                                  <div className="w-7 h-7 rounded bg-slate-800 shrink-0" />
                                )}
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold truncate">{ch.label}</div>
                                  <div className="text-[10px] text-slate-400 truncate">{ch.weapon}</div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                  {/* AI Style Selector */}
                  <div className="mt-3.5">
                    <div className="text-xs font-semibold text-slate-300 mb-1.5">
                      Estilo de rival IA
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {AI_STYLES.map((style) => {
                        const selected = aiStyle === style.id;
                        return (
                          <button
                            key={style.id}
                            type="button"
                            onClick={() => setAiStyle(style.id)}
                            className={`text-left p-2.5 rounded-lg border transition-colors ${
                              selected
                                ? 'bg-amber-600/20 border-amber-500 text-slate-100'
                                : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="text-xs font-semibold">{style.label}</div>
                            <div className="mt-0.5 text-[11px] text-slate-400 leading-snug">{style.desc}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick Control Summary */}
                  <div className="mt-3.5 pt-3 border-t border-slate-800/90 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-[11px] text-slate-300">
                    <div><span className="font-mono text-amber-300">A/D · ←/→</span> Desplazar</div>
                    <div><span className="font-mono text-amber-300">Espacio</span> Salto</div>
                    <div><span className="font-mono text-amber-300">S / ↓</span> Agacharse</div>
                    <div><span className="font-mono text-amber-300">J</span> Ataque / Combo</div>
                    <div><span className="font-mono text-sky-300">K / Mayús+K / S+K</span> Bloqueos</div>
                    <div><span className="font-mono text-amber-300">I</span> Estocada</div>
                    <div><span className="font-mono text-amber-300">L</span> Esquiva</div>
                    <div><span className="font-mono text-amber-300">Mayús+J/I</span> Fuerte / Alto</div>
                    <div><span className="font-mono text-amber-300">S+J / S+L</span> Bajo / Deslizar</div>
                    <div><span className="font-mono text-amber-300">E</span> Empujón</div>
                    <div><span className="font-mono text-amber-300">F</span> Remate (rival 1 PV)</div>
                    <div><span className="font-mono text-amber-300">1 / 2 / 3</span> Ritmo · <span className="font-mono text-amber-300">P</span> Pausa</div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => startNewDuel(aiStyle, playerChar, enemyChar)}
                      className="px-6 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      Iniciar Duelo
                    </button>
                    <button
                      type="button"
                      onClick={() => setOptionsOpen(true)}
                      className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      Opciones
                    </button>
                  </div>
                  </div>
                </div>
              </div>
            )}

            {/* Pause Overlay */}
            {phase === 'PAUSED' && (
              <div className="absolute inset-0 bg-black/75 flex items-center justify-center p-4">
                <div className="w-full max-w-sm rounded-xl bg-[#141A24] border border-slate-700 p-6 text-center shadow-2xl">
                  <Shield className="w-8 h-8 text-amber-500 mx-auto" />
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-100">
                    Duelo en Pausa
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Simulación detenida en el tick {hud.ticks}
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={togglePause}
                      className="w-full py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors"
                    >
                      Reanudar
                    </button>
                    <button
                      type="button"
                      onClick={() => startNewDuel(aiStyle)}
                      className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-sm font-medium transition-colors"
                    >
                      Reiniciar Duelo
                    </button>
                    <button
                      type="button"
                      onClick={() => setOptionsOpen(true)}
                      className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium transition-colors"
                    >
                      Opciones
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhase('TITLE_MENU')}
                      className="w-full py-2 rounded-lg text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors"
                    >
                      Volver al Menú
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Outcome Overlay */}
            {phase === 'ROUND_SUMMARY' && (
              <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-4">
                <div className="w-full max-w-md rounded-xl bg-[#141A24] border border-slate-700 p-6 shadow-2xl">
                  <div className="text-xs font-medium text-slate-400">
                    {hud.finishReason ?? 'Fin del duelo'} · {rivalStyleLabel}
                  </div>
                  <h2
                    className={`mt-1 font-display text-2xl sm:text-3xl font-bold ${
                      hud.winner === 'player' ? 'text-amber-400' : 'text-red-400'
                    }`}
                  >
                    {hud.winner === 'player' ? 'Victoria en el Claustro' : 'Derrota en el Claustro'}
                  </h2>

                  <div className="mt-4 grid grid-cols-2 gap-3 py-3 border-y border-slate-800 text-xs">
                    <div>
                      <div className="text-slate-400">PV restantes (Jugador)</div>
                      <div className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-slate-100">
                        {hud.playerHp} / {hud.playerMaxHp}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Duración del combate</div>
                      <div className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-slate-100">
                        {durationSec}s ({hud.ticks} ticks)
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Paradas de precisión</div>
                      <div className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-amber-300">
                        {hud.playerParries}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Golpes conectados</div>
                      <div className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-slate-100">
                        {hud.playerHits}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => startNewDuel(aiStyle)}
                      className="flex-1 py-2.5 px-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Revancha
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhase('TITLE_MENU')}
                      className="py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      Cambiar Rival
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile / Touch Controls */}
          {showTouchControls && (
            <TouchControls
              pace={hud.pace}
              canFinisher={hud.enemyHp === 1}
              onTogglePace={handleToggleTouchPace}
              onButtonStateChange={handleTouchStateChange}
            />
          )}

          {/* Compact Keyboard Legend (Desktop during active duel) */}
          {phase === 'PLAYING' && !showTouchControls && (
            <div className="w-full px-3 py-2 rounded-lg bg-[#121722] border border-slate-800/80 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span><strong className="font-mono text-slate-200">A/D</strong> Mover</span>
                <span><strong className="font-mono text-slate-200">Espacio</strong> Salto</span>
                <span><strong className="font-mono text-slate-200">S</strong> Agachar</span>
                <span><strong className="font-mono text-slate-200">J</strong> Ataque/Combo</span>
                <span><strong className="font-mono text-sky-300">K / Mayús+K / S+K</strong> Bloq. Medio/Alto/Bajo</span>
                <span><strong className="font-mono text-slate-200">I</strong> Estocada</span>
                <span><strong className="font-mono text-slate-200">L</strong> Esquiva</span>
                <span><strong className="font-mono text-slate-200">Mayús+J/I</strong> Fuerte/Alto</span>
                <span><strong className="font-mono text-slate-200">S+J/L</strong> Bajo/Deslizar</span>
                <span><strong className="font-mono text-slate-200">E</strong> Empujón</span>
                <span><strong className="font-mono text-red-300">F</strong> Remate</span>
              </div>
              <div className="font-mono text-slate-400 whitespace-nowrap">
                1/2/3 Ritmo · P/Esc Pausa
              </div>
            </div>
          )}
        </div>
      </main>

      <OptionsModal
        open={optionsOpen}
        options={options}
        onChange={setOptions}
        onClose={() => setOptionsOpen(false)}
      />
    </div>
  );
}

export default App;
