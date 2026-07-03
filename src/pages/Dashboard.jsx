import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  // Quick Boxes သေးသေးလှလှလေးများ Data
  const quickBoxes = [
    {
      id: 'first-date',
      title: 'Our First Date',
      subtitle: 'အမှတ်တရ နေ့ရက်ကလေး',
      path: '/date', 
      color: 'from-rose-950/40 to-pink-900/20',
      borderColor: 'hover:border-rose-500/50',
      iconColor: 'text-rose-400'
    },
    {
      id: 'birthday',
      title: 'Our Birthday',
      subtitle: 'မွေးနေ့ ဆုတောင်းလေးများ',
      path: '/birthday',
      color: 'from-violet-950/40 to-purple-900/20',
      borderColor: 'hover:border-violet-500/50',
      iconColor: 'text-violet-400'
    },
    {
      id: 'gallery',
      title: 'Our Gallery',
      subtitle: 'ချစ်စရာ ပုံရိပ်လေးတွေ',
      path: '/gallery',
      color: 'from-cyan-950/40 to-blue-900/20',
      borderColor: 'hover:border-cyan-500/50',
      iconColor: 'text-cyan-400'
    },
    {
      id: 'dear-you',
      title: 'Dear You',
      subtitle: 'ရင်ဖွင့်စာတိုလေး ဖတ်ရန်',
      path: '/dear',
      color: 'from-amber-950/40 to-orange-900/20',
      borderColor: 'hover:border-amber-500/50',
      iconColor: 'text-amber-400'
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#040508] flex flex-col justify-center items-center p-5 overflow-hidden font-sans select-none">
      
      {/* -------------------------------------------
          NO BLUR - HIGH CONTRAST NEON ANIMATION BG
      --------------------------------------------- */}
      <style>
        {`
          @keyframes waveGlow {
            0% { transform: translate(0px, 0px) scale(1) rotate(0deg); opacity: 0.4; }
            50% { transform: translate(40px, -60px) scale(1.3) rotate(180deg); opacity: 0.7; }
            100% { transform: translate(-20px, 40px) scale(0.9) rotate(360deg); opacity: 0.4; }
          }
          .glow-wave {
            position: absolute;
            border-radius: 45%;
            animation: waveGlow 10s infinite alternate ease-in-out;
            z-index: 0;
            mix-blend-mode: plus-lighter;
          }
          /* Animation တွေကို ဝါးမသွားစေဘဲ အလင်းထွက်အား ပိုကောင်းအောင် ပြင်ဆင်ထားမှု */
          .wave-1 { width: 450px; height: 450px; background: radial-gradient(circle, rgba(255,46,147,0.2) 0%, transparent 65%); top: -10%; left: -10%; animation-duration: 9s; }
          .wave-2 { width: 550px; height: 550px; background: radial-gradient(circle, rgba(157,78,221,0.18) 0%, transparent 65%); bottom: -15%; right: -15%; animation-duration: 13s; }
          .wave-3 { width: 380px; height: 380px; background: radial-gradient(circle, rgba(0,245,212,0.12) 0%, transparent 65%); top: 35%; left: 25%; animation-duration: 11s; }
        `}
      </style>

      {/* Floating Glowing Waves (အကြည်လင်းဆုံး ဗားရှင်း) */}
      <div className="glow-wave wave-1"></div>
      <div className="glow-wave wave-2"></div>
      <div className="glow-wave wave-3"></div>

      {/* Depth တိုးပေးမယ့် Background Grid line များ */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] z-0" />

      {/* -------------------------------------------
          MAIN WRAPPER (NO BLUR - SOLID OPAQUE CARDS)
      --------------------------------------------- */}
      <div className="w-full max-w-sm z-10 space-y-4">
        
        {/* Center Cute Deco Logo */}
        <div className="flex flex-col items-center justify-center mb-6">
          <span className="text-2xl animate-bounce">✨</span>
          <p className="text-[11px] uppercase tracking-[0.3em] text-pink-400 font-medium mt-1">Our Universe</p>
        </div>

        {/* Quick Boxes - 2 Column Grid Structure (No blur, Pure Solid/Semi-dark look) */}
        <div className="grid grid-cols-2 gap-3.5">
          {quickBoxes.map((box) => (
            <button
              key={box.id}
              onClick={() => navigate(box.path)}
              className={`relative overflow-hidden text-left p-4 rounded-2xl bg-gradient-to-br ${box.color} border border-white/10 ${box.borderColor} active:scale-95 transition-all duration-300 h-32 flex flex-col justify-between group shadow-[0_8px_30px_rgb(0,0,0,0.3)]`}
            >
              {/* Card Top Icon Circle */}
              <div className="w-8 h-8 rounded-xl bg-black/40 flex items-center justify-center border border-white/10 group-hover:border-white/30 group-hover:bg-black/60 transition-all">
                <svg className={`w-4 h-4 ${box.iconColor}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-0.5 z-10">
                <h3 className="font-semibold text-[14px] text-white/90 group-hover:text-white group-hover:scale-[1.02] origin-left transition-all">
                  {box.title}
                </h3>
                <p className="text-[13px] text-slate-400 font-light font-bold truncate">
                  {box.subtitle}
                </p>
              </div>

              {/* Gradient Bottom Glow Bar on Hover */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </button>
          ))}
        </div>

        {/* Compact Bottom Credit */}
        <div className="text-center pt-4">
          <p className="text-[9px] text-slate-600 tracking-widest uppercase">
            tap to open a chapter
          </p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;