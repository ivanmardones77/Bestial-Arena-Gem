import React, { useRef } from 'react';
import { FolderOpen, Volume2, VolumeX, X } from 'lucide-react';
import type { GameOptions } from '../game/types';

interface OptionsModalProps {
  open: boolean;
  options: GameOptions;
  onChange: (next: GameOptions) => void;
  onClose: () => void;
}

export const OptionsModal: React.FC<OptionsModalProps> = ({
  open,
  options,
  onChange,
  onClose,
}) => {
  const folderInputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const handleFolderSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const pngNames: string[] = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      if (f.name.toLowerCase().endsWith('.png') || f.name.toLowerCase().endsWith('.json')) {
        pngNames.push(f.name);
      }
    }
    onChange({
      ...options,
      customAtlasNames: pngNames.slice(0, 24),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="options-title"
    >
      <div className="w-full max-w-lg rounded-xl bg-[#141A24] border border-slate-700/80 p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <h2 id="options-title" className="font-display text-xl font-bold text-slate-100">
            Opciones de Arena
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
            aria-label="Cerrar opciones"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Audio */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-slate-100">Sonido de combate</div>
              <div className="text-xs text-slate-400">Efectos metálicos de parada, acero y golpes</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onChange({ ...options, muted: !options.muted })}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                {options.muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
                {options.muted ? 'Silenciado' : 'Activo'}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(options.volume * 100)}
                onChange={(e) => onChange({ ...options, volume: Number(e.target.value) / 100 })}
                className="w-24 accent-amber-500"
                aria-label="Volumen"
              />
            </div>
          </div>

          {/* Touch Controls Visibility */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-slate-100">Controles táctiles</div>
              <div className="text-xs text-slate-400">Botones en pantalla para móvil y tableta</div>
            </div>
            <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
              {(['auto', 'always', 'off'] as const).map((mode) => {
                const label = mode === 'auto' ? 'Auto' : mode === 'always' ? 'Siempre' : 'Ocultos';
                const active = options.touchMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onChange({ ...options, touchMode: mode })}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hitboxes Overlay */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-slate-100">Geometría de impacto</div>
              <div className="text-xs text-slate-400">Mostrar cajas de alcance de espada y cuerpo</div>
            </div>
            <button
              type="button"
              onClick={() => onChange({ ...options, showHitboxes: !options.showHitboxes })}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                options.showHitboxes
                  ? 'bg-amber-600/20 border-amber-500 text-amber-300'
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              {options.showHitboxes ? 'Visible' : 'Oculta'}
            </button>
          </div>

          {/* Local Atlas Folder Import (from LEEME.txt) */}
          <div className="pt-4 border-t border-slate-800">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-slate-100">
                  Carpeta del juego original (atlas locales)
                </div>
                <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                  Importación local en tu navegador; no transmite archivos ni altera tu carpeta original.
                </div>
              </div>
              <button
                type="button"
                onClick={() => folderInputRef.current?.click()}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 text-xs font-medium flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <FolderOpen className="w-4 h-4 text-amber-400" />
                Seleccionar carpeta
              </button>
              <input
                ref={folderInputRef}
                type="file"
                {...({ webkitdirectory: '', directory: '' } as Record<string, string>)}
                multiple
                className="hidden"
                onChange={handleFolderSelect}
              />
            </div>
            {options.customAtlasNames.length > 0 && (
              <div className="mt-2 text-xs text-amber-300 font-mono tabular-nums">
                {options.customAtlasNames.length} archivos detectados localmente ({options.customAtlasNames.slice(0, 3).join(', ')}...)
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors"
          >
            Guardar y cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
