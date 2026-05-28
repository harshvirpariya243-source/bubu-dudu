import React, { useState, useRef, useEffect } from 'react';

export default function App() {
  const [activeAction, setActiveAction] = useState(null); 
  const [effectText, setEffectText] = useState('');
  const idleTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, []);

  const handleAction = (action) => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);

    setActiveAction(action);

    // if (action === 'punch') setEffectText('POW! 💥');
    // else if (action === 'kick') setEffectText('BAM! 💢');
    // else if (action === 'kiss') setEffectText('SMOOCH! 💋');
    // else if (action === 'hug') setEffectText('Awww! 💖');

    idleTimerRef.current = setTimeout(() => {
      setActiveAction(null);
      setEffectText('');
    }, 10000);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[3rem] p-8 md:p-12 flex flex-col items-center">
        
        <h1 className="text-3xl font-extrabold text-slate-800 mb-8 tracking-tight">
          BUBU🐼 & DUDU🧸
        </h1>

        <div className="relative w-full h-80 md:h-96 bg-slate-50 rounded-3xl flex items-center justify-center mb-10 overflow-hidden shadow-inner">
          
          {effectText && (
            <div className="absolute top-6 z-10 animate-bounce">
              <span className="text-5xl font-black text-slate-800 drop-shadow-md">
                {effectText}
              </span>
            </div>
          )}

          {!activeAction ? (
            <img 
              src="./idle.png" 
              alt="Idle Avatar"
              className="h-full w-auto object-contain animate-fade-in"
            />
          ) : (
            <video 
              key={activeAction}
              src={`./${activeAction}.mp4`} 
              autoPlay 
              playsInline
              className="h-full w-auto object-contain animate-fade-in"
            />
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          <button 
            onClick={() => handleAction('punch')}
            className="py-4 px-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full shadow-lg hover:shadow-red-500/30 transition-all duration-200"
          >
            Punch Him
          </button>
          <button 
            onClick={() => handleAction('kick')}
            className="py-4 px-2 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full shadow-lg hover:shadow-orange-500/30 transition-all duration-200"
          >
            Kick Him
          </button>
          <button 
            onClick={() => handleAction('kiss')}
            className="py-4 px-2 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full shadow-lg hover:shadow-pink-500/30 transition-all duration-200"
          >
            Kiss Him
          </button>
          <button 
            onClick={() => handleAction('hug')}
            className="py-4 px-2 bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-full shadow-lg hover:shadow-purple-500/30 transition-all duration-200"
          >
            Hug Him
          </button>
        </div>
      </div>
    </div>
  );
}