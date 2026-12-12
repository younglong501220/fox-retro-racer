import React, { useState } from 'react';
import { sound } from '../audio/soundEngine';

interface RacerFigureProps {
  variant?: 'standing' | 'portrait';
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

/**
 * Rusty the fox racer — an original mascot drawn with SVG.
 */
export const RacerFigure: React.FC<RacerFigureProps> = ({
  variant: initialVariant = 'standing',
  size = 'md',
  interactive = true,
}) => {
  const [variant, setVariant] = useState<'standing' | 'portrait'>(initialVariant);
  const [isWaving, setIsWaving] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    sound.init();
    sound.playCoin();
    setIsWaving(true);
    setTimeout(() => setIsWaving(false), 800);
  };

  const handleToggleVariant = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.init();
    sound.playNitro();
    setVariant(v => (v === 'standing' ? 'portrait' : 'standing'));
  };

  const sizeClass = size === 'sm' ? 'w-24 h-32' : size === 'lg' ? 'w-44 h-56' : 'w-32 h-44';

  // Shared fox head (centered at 100,80 in a 200-wide viewBox)
  const head = (
    <g>
      {/* Ears */}
      <polygon points="58,62 70,10 98,48" fill="#ea580c" stroke="#7c2d12" strokeWidth="4" strokeLinejoin="round" />
      <polygon points="142,62 130,10 102,48" fill="#ea580c" stroke="#7c2d12" strokeWidth="4" strokeLinejoin="round" />
      <polygon points="68,52 74,26 90,46" fill="#fed7aa" />
      <polygon points="132,52 126,26 110,46" fill="#fed7aa" />
      {/* Head */}
      <path d="M52 80 Q100 20 148 80 Q144 124 100 138 Q56 124 52 80 Z" fill="#f97316" stroke="#7c2d12" strokeWidth="4" />
      {/* White cheeks / muzzle */}
      <path d="M66 100 Q100 150 134 100 Q122 120 100 124 Q78 120 66 100 Z" fill="#fff7ed" />
      {/* Racing goggles pushed up */}
      <rect x="62" y="52" width="76" height="12" rx="6" fill="#1e293b" />
      <circle cx="82" cy="58" r="11" fill="#38bdf8" stroke="#1e293b" strokeWidth="4" />
      <circle cx="118" cy="58" r="11" fill="#38bdf8" stroke="#1e293b" strokeWidth="4" />
      {/* Eyes */}
      <ellipse cx="84" cy="86" rx="6" ry="8" fill="#1c1917" />
      <ellipse cx="116" cy="86" rx="6" ry="8" fill="#1c1917" />
      <circle cx="82" cy="83" r="2" fill="#fff" />
      <circle cx="114" cy="83" r="2" fill="#fff" />
      {/* Nose + grin */}
      <ellipse cx="100" cy="108" rx="7" ry="5" fill="#1c1917" />
      <path d="M88 116 Q100 126 112 116" stroke="#7c2d12" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );

  return (
    <div className="flex flex-col items-center select-none group">
      {interactive && (
        <div className="flex items-center gap-2 mb-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={handleToggleVariant}
            className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-neutral-900/90 border border-yellow-400/40 text-yellow-300 hover:bg-yellow-400 hover:text-neutral-950 transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
            title="點擊切換：全身站姿 / 大頭照徽章"
          >
            <span>✨</span>
            <span>切換造型：{variant === 'standing' ? '全身站姿' : '大頭照徽章'}</span>
            <span className="text-[9px] opacity-75">↻</span>
          </button>
        </div>
      )}

      <div
        onClick={handleClick}
        className={`relative cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 ${
          isWaving ? 'animate-bounce' : ''
        }`}
        title="點擊小狐狸互動！"
      >
        {variant === 'standing' ? (
          <svg className={`${sizeClass} drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]`} viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Bushy tail */}
            <path d="M138 200 Q196 170 186 120 Q176 150 150 160 Z" fill="#f97316" stroke="#7c2d12" strokeWidth="4" />
            <path d="M178 128 Q186 120 186 120 Q190 140 176 150 Z" fill="#fff7ed" />
            {/* Racing suit body */}
            <path d="M66 140 Q100 128 134 140 L142 214 Q100 226 58 214 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="4" />
            <rect x="94" y="140" width="12" height="76" fill="#facc15" />
            <circle cx="122" cy="170" r="10" fill="#fff" stroke="#1e3a8a" strokeWidth="3" />
            <text x="122" y="175" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1e3a8a" fontFamily="sans-serif">7</text>
            {/* Arms (one waving) */}
            <path d="M66 150 Q40 160 36 188" stroke="#1e3a8a" strokeWidth="14" strokeLinecap="round" />
            <path d="M134 150 Q160 140 166 112" stroke="#1e3a8a" strokeWidth="14" strokeLinecap="round" />
            <circle cx="36" cy="192" r="9" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
            <circle cx="166" cy="108" r="9" fill="#f8fafc" stroke="#475569" strokeWidth="3" />
            {/* Legs + sneakers */}
            <rect x="72" y="212" width="20" height="26" fill="#1e3a8a" />
            <rect x="108" y="212" width="20" height="26" fill="#1e3a8a" />
            <rect x="62" y="236" width="36" height="14" rx="7" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3" />
            <rect x="102" y="236" width="36" height="14" rx="7" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3" />
            {/* Scarf */}
            <path d="M70 136 Q100 148 130 136 L134 146 Q100 158 66 146 Z" fill="#facc15" stroke="#a16207" strokeWidth="3" />
            <path d="M68 144 L44 156 L52 166 L76 150 Z" fill="#facc15" stroke="#a16207" strokeWidth="3" />
            {head}
          </svg>
        ) : (
          <svg className={`${sizeClass} drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]`} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="88" r="84" fill="#1e293b" stroke="#facc15" strokeWidth="6" />
            {head}
            <g transform="translate(0, 15)">
              <rect x="36" y="146" width="128" height="24" rx="12" fill="#ffde59" stroke="#b45309" strokeWidth="2" />
              <text x="100" y="162" textAnchor="middle" fill="#78350f" fontSize="11" fontWeight="900" fontFamily="sans-serif" letterSpacing="1">
                ★ FOX RACER ★
              </text>
            </g>
          </svg>
        )}
      </div>

      <span className="text-[11px] font-bold text-neutral-400 mt-1 tracking-wider uppercase flex items-center gap-1">
        <span className="text-yellow-400">★</span>
        <span>小狐狸洛奇</span>
        <span className="text-yellow-400">★</span>
      </span>
    </div>
  );
};
