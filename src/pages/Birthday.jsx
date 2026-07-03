import React from 'react'
import { useNavigate } from 'react-router-dom';

const Birthday = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#06070D] flex flex-col items-center justify-center p-6 overflow-hidden font-sans select-none">
      
      {/* -------------------------------------------
          PURE TEXT GLOW & REVEAL ANIMATIONS
      --------------------------------------------- */}
      <style>
        {`
          @keyframes textReveal {
            0% { opacity: 0; transform: translateY(30px); filter: blur(8px); }
            100% { opacity: 1; transform: translateY(0); filter: blur(0); }
          }

          @keyframes textFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }

          @keyframes pulseTextGlow {
            0%, 100% { text-shadow: 0 0 10px rgba(255,46,147,0.2), 0 0 20px rgba(255,46,147,0.1); }
            50% { text-shadow: 0 0 20px rgba(255,46,147,0.5), 0 0 30px rgba(255,142,161,0.3); }
          }

          /* Sequencing Text Animations */
          .reveal-block-1 { animation: textReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
          .reveal-block-2 { animation: textReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards; opacity: 0; }
          .reveal-block-3 { animation: textReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards; opacity: 0; }
          .reveal-block-4 { animation: textReveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.9s forwards; opacity: 0; }

          .icon-floating { animation: textFloat 3.5s infinite ease-in-out; }
          .neon-soft-text { animation: pulseTextGlow 4s infinite ease-in-out; }
        `}
      </style>

      {/* Clean Grid Overlay (No Blur) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] z-0" />

      {/* Back to Dashboard Button */}
      <button 
        onClick={() => navigate('/dashboard')}
        className="absolute top-6 left-6 z-20 text-xs text-slate-400 hover:text-white flex items-center gap-2 bg-white/5 px-3 py-2 rounded-xl border border-white/5 transition-all active:scale-95"
      >
        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back
      </button>

      {/* -------------------------------------------
          MAIN TYPOGRAPHY CONTENT
      --------------------------------------------- */}
      <div className="w-full max-w-sm z-10 flex flex-col space-y-8 px-2">
        
        {/* Top Celebration Icon */}
        <div className="text-center icon-floating reveal-block-1">
          <span className="text-4xl drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">🎂</span>
        </div>

        {/* Header Typography */}
        <div className="text-center space-y-1.5 reveal-block-2">
          <h1 className="text-3xl font-extrabold tracking-wide text-white uppercase">
            Our Birthday
          </h1>
          <h2 className="text-xl font-medium text-pink-400 tracking-wider neon-soft-text">
            My Precious One ✨
          </h2>
        </div>

        {/* Text Story Box (Pure Solid Dark - High Contrast) */}
        <div className="bg-[#111322] border border-white/10 p-7 rounded-[2.5rem] shadow-[0_15px_40px_rgba(0,0,0,0.4)] text-center space-y-6 reveal-block-3">
          <p className="text-[14px] text-slate-200 leading-relaxed font-light px-1">
            "ဒီကမ္ဘာမြေပေါ်မှာ မမရှိနေပေးတာဟာ  မောင့်အတွက်တော့ အကြီးမားဆုံးသော ကောင်းချီးတစ်ခုပဲ။ 
            ပျော်ရွှင်ရတဲ့ နေ့ရက်တိုင်းမှာ  မမ ဘေးနား အမြဲရှိခွင့်ပေးပါနော်..."
          </p>

          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto" />

          {/* Bullet Wishes (Text Only) */}
          <div className="text-left space-y-3.5 pt-1 px-1">
            <div className="flex items-start gap-3 text-[12px] text-slate-400">
              <span className="text-rose-400 text-sm leading-none">✦</span>
              <span className="leading-relaxed">25.7.2003</span>
            </div>
            <div className="flex items-start gap-3 text-[12px] text-slate-400">
              <span className="text-pink-400 text-sm leading-none">✦</span>
              <span className="leading-relaxed">13.5.2006</span>
            </div>
            <div className="flex items-start gap-3 text-[12px] text-slate-400">
              <span className="text-amber-400 text-sm leading-none">✦</span>
              <span className="leading-relaxed">Taurus & Leo</span>
            </div>
          </div>
        </div>

        {/* Floating Stamp Note */}
        <div className="text-center reveal-block-4">
          <p className="text-[10px] font-mono tracking-[0.2em] text-pink-400/80 uppercase bg-pink-500/10 inline-block px-4 py-1.5 rounded-full border border-pink-500/20">
            Forever & Always ⏳
          </p>
        </div>

      </div>
    </div>
  );
};

export default Birthday;