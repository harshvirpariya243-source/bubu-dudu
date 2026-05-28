import React from 'react';

export default function ControlPanel({ onAction }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      <button 
        onClick={() => onAction('punch', 'POW! 💥')}
        className="group relative px-6 py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-red-500/80 hover:shadow-[0_0_20px_rgba(239,68,68,0.5)] transition-all duration-300 hover:-translate-y-1 active:translate-y-1 active:scale-95"
      >
        <span className="text-white font-semibold text-lg tracking-wide group-hover:text-white transition-colors">Punch Him</span>
      </button>

      <button 
        onClick={() => onAction('kick', 'BAM! 💢')}
        className="group relative px-6 py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-orange-500/80 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all duration-300 hover:-translate-y-1 active:translate-y-1 active:scale-95"
      >
        <span className="text-white font-semibold text-lg tracking-wide transition-colors">Kick Him</span>
      </button>

      <button 
        onClick={() => onAction('kiss', 'SMOOCH! 💋')}
        className="group relative px-6 py-4 bg-[#a855f7] border border-[#a855f7]/50 rounded-2xl hover:bg-[#b975f8] shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.7)] transition-all duration-300 hover:-translate-y-1 active:translate-y-1 active:scale-95"
      >
        <span className="text-white font-semibold text-lg tracking-wide transition-colors">Kiss Him</span>
      </button>

      <button 
        onClick={() => onAction('hug', 'HUGS! 💖')}
        className="group relative px-6 py-4 bg-[#a855f7] border border-[#a855f7]/50 rounded-2xl hover:bg-[#b975f8] shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.7)] transition-all duration-300 hover:-translate-y-1 active:translate-y-1 active:scale-95"
      >
        <span className="text-white font-semibold text-lg tracking-wide transition-colors">Hug Him</span>
      </button>
    </div>
  );
}