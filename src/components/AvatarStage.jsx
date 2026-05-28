import React from 'react';
import { boyAssets, girlAssets } from '../constants/assets';

export default function AvatarStage({ interactionState, effectText }) {
  const isHurt = interactionState === 'punch' || interactionState === 'kick';
  const isHealed = interactionState === 'kiss' || interactionState === 'hug';

  return (
    <div className="relative flex justify-center items-end gap-8 md:gap-16 w-full h-64 md:h-80 mb-10">
      
      {effectText && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none animate-bounce">
          <span className={`text-5xl md:text-7xl font-black drop-shadow-xl ${
            isHurt ? 'text-yellow-400' : 'text-pink-400'
          }`}>
            {effectText}
          </span>
        </div>
      )}

      <div className="relative w-40 md:w-56 h-full flex items-end justify-center">
        <img 
          src={girlAssets[interactionState]} 
          alt="Girl"
          className={`max-h-full object-contain transition-transform duration-300 ${
            isHurt ? '-translate-x-4 scale-110' : 
            isHealed ? 'translate-x-2 scale-105' : 'scale-100'
          }`}
        />
      </div>

      <div className="relative w-40 md:w-56 h-full flex items-end justify-center">
        <img 
          src={boyAssets[interactionState]} 
          alt="Boy"
          className={`max-h-full object-contain transition-transform duration-300 ${
            isHurt ? 'translate-x-4 rotate-6 opacity-80' : 
            isHealed ? 'scale-110 drop-shadow-[0_0_15px_rgba(236,72,153,0.6)]' : 'scale-100'
          }`}
        />
      </div>
    </div>
  );
}