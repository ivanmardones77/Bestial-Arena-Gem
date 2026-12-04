import React, { useRef } from 'react';
import type { Pace } from '../game/types';

export type VirtualButtonId =
  | 'left'
  | 'right'
  | 'crouch'
  | 'jump'
  | 'attack'
  | 'parry'
  | 'parryHigh'
  | 'parryLow'
  | 'thrust'
  | 'dodge'
  | 'shove'
  | 'heavy'
  | 'high'
  | 'finisher';

interface TouchControlsProps {
  pace: Pace;
  canFinisher: boolean;
  onTogglePace: () => void;
  onButtonStateChange: (activeButtons: Set<VirtualButtonId>) => void;
}

export const TouchControls: React.FC<TouchControlsProps> = ({
  pace,
  canFinisher,
  onTogglePace,
  onButtonStateChange,
}) => {
  const pointerMapRef = useRef<Map<number, VirtualButtonId>>(new Map());

  const emitActive = () => {
    const active = new Set<VirtualButtonId>(pointerMapRef.current.values());
    onButtonStateChange(active);
  };

  const handleDown = (id: VirtualButtonId) => (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture unavailable
    }
    pointerMapRef.current.set(e.pointerId, id);
    emitActive();
  };

  const handleUpOrCancel = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (pointerMapRef.current.has(e.pointerId)) {
      pointerMapRef.current.delete(e.pointerId);
      emitActive();
    }
  };

  const paceLabel = pace === 1 ? 'Paso' : pace === 2 ? 'Trote' : 'Carrera';

  const padBtnClass =
    'touch-action-none min-w-[48px] min-h-[48px] px-3 py-2.5 rounded-lg bg-[#1A212E]/90 border border-slate-700/80 text-slate-100 text-xs font-semibold active:bg-amber-600/40 active:border-amber-400 transition-colors whitespace-nowrap shrink-0 flex items-center justify-center';

  const actionBtnClass =
    'touch-action-none min-w-[54px] min-h-[46px] px-3 py-2 rounded-lg bg-[#1A212E]/90 border border-slate-700/80 text-slate-100 text-xs font-semibold active:bg-amber-600/40 active:border-amber-400 transition-colors whitespace-nowrap shrink-0 flex items-center justify-center';

  return (
    <div
      className="w-full px-3 py-2.5 bg-[#0F141D]/95 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 select-none"
      data-testid="touch-controls"
    >
      {/* Left Cluster: Direction + Crouch + Jump + Pace */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={padBtnClass}
          onPointerDown={handleDown('left')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
          aria-label="Mover izquierda"
        >
          ←
        </button>
        <button
          type="button"
          className={padBtnClass}
          onPointerDown={handleDown('crouch')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
          aria-label="Agacharse"
        >
          ↓ Agachar
        </button>
        <button
          type="button"
          className={padBtnClass}
          onPointerDown={handleDown('right')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
          aria-label="Mover derecha"
        >
          →
        </button>
        <button
          type="button"
          className={padBtnClass}
          onPointerDown={handleDown('jump')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
          aria-label="Salto"
        >
          Salto
        </button>
        <button
          type="button"
          onClick={onTogglePace}
          className="min-h-[48px] px-3 py-2 rounded-lg bg-slate-800/90 border border-slate-700 text-amber-300 text-xs font-medium whitespace-nowrap shrink-0"
          aria-label="Alternar ritmo"
        >
          Correr: {paceLabel}
        </button>
      </div>

      {/* Right Cluster: Direct Combat Actions */}
      <div className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap sm:items-center">
        <button
          type="button"
          className={`${actionBtnClass} border-amber-500/50 text-amber-200`}
          onPointerDown={handleDown('attack')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Ataque
        </button>
        <button
          type="button"
          className={`${actionBtnClass} border-sky-500/40 text-sky-200`}
          onPointerDown={handleDown('parryHigh')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Bloq. Alto
        </button>
        <button
          type="button"
          className={`${actionBtnClass} border-sky-500/40 text-sky-200`}
          onPointerDown={handleDown('parry')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Bloq. Medio
        </button>
        <button
          type="button"
          className={`${actionBtnClass} border-sky-500/40 text-sky-200`}
          onPointerDown={handleDown('parryLow')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Bloq. Bajo
        </button>
        <button
          type="button"
          className={actionBtnClass}
          onPointerDown={handleDown('thrust')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Estocada
        </button>
        <button
          type="button"
          className={actionBtnClass}
          onPointerDown={handleDown('dodge')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Esquiva
        </button>
        <button
          type="button"
          className={actionBtnClass}
          onPointerDown={handleDown('high')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Alto
        </button>
        <button
          type="button"
          className={actionBtnClass}
          onPointerDown={handleDown('heavy')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Fuerte
        </button>
        <button
          type="button"
          className={actionBtnClass}
          onPointerDown={handleDown('shove')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Empujón
        </button>
        <button
          type="button"
          className={`${actionBtnClass} ${
            canFinisher
              ? 'bg-red-700/90 border-red-400 text-white'
              : 'opacity-45 border-slate-800 text-slate-400'
          }`}
          onPointerDown={handleDown('finisher')}
          onPointerUp={handleUpOrCancel}
          onPointerCancel={handleUpOrCancel}
          onLostPointerCapture={handleUpOrCancel}
        >
          Remate
        </button>
      </div>
    </div>
  );
};
