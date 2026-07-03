import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dear = () => {
  const navigate = useNavigate();

  // YouTube Shorts ID နှင့် Autoplay, Loop ပတ်ရန် Parameter များ
  const youtubeVideoId = "kjKvb1LvMwI";
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&loop=1&playlist=${youtubeVideoId}&mute=0&controls=0&showinfo=0&rel=0`;

  return (
    <div className="relative min-h-screen bg-[#06070D] flex flex-col items-center justify-center p-4 overflow-hidden font-sans select-none">

      {/* -------------------------------------------
          HIDDEN YOUTUBE PLAYER (အသံသီးသန့် Loop ပတ်ရန်)
      --------------------------------------------- */}
      <iframe
        src={youtubeEmbedUrl}
        allow="autoplay"
        title="Background Music"
        className="absolute w-1 h-1 opacity-0 pointer-events-none"
      />

      {/* -------------------------------------------
          DEAR YOU - TEXT FLOATING & FADE ANIMATIONS
      --------------------------------------------- */}
      <style>
        {`
          @keyframes paragraphReveal {
            0% { opacity: 0; transform: translateY(20px); filter: blur(5px); }
            100% { opacity: 1; transform: translateY(0); filter: blur(0); }
          }

          @keyframes fluidFloat {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-8px) rotate(0.5deg); }
          }

          .text-fade-1 { animation: paragraphReveal 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards; opacity: 0; }
          .text-fade-2 { animation: paragraphReveal 1.2s cubic-bezier(0.25, 1, 0.5, 1) 0.4s forwards; opacity: 0; }
          .text-fade-3 { animation: paragraphReveal 1.2s cubic-bezier(0.25, 1, 0.5, 1) 0.8s forwards; opacity: 0; }
          .text-fade-4 { animation: paragraphReveal 1.2s cubic-bezier(0.25, 1, 0.5, 1) 1.2s forwards; opacity: 0; }

          .letter-float-card { 
            animation: fluidFloat 6s infinite ease-in-out; 
          }
        `}
      </style>

      {/* Ambient Starry Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

      {/* Back to Dashboard Button */}
      <button
        onClick={() => navigate('/dashboard')}
        className="absolute top-5 left-5 z-20 text-xs text-slate-400 hover:text-white flex items-center gap-1.5 bg-white/5 px-3 py-2 rounded-xl border border-white/5 transition-all active:scale-95"
      >
        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back
      </button>

      {/* -------------------------------------------
          MAIN WRAPPER & FLOATING LETTER CARD
      --------------------------------------------- */}
      <div className="w-full max-w-[340px] z-10 flex flex-col space-y-5 mt-6">

     

        {/* The Floating Letter Content */}
        <div className="letter-float-card bg-[#111322] border border-white/10 p-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-4 text-center">

          <h1 className="text-lg font-bold text-white tracking-wide text-fade-2">
            Dear, My Universe 💌
          </h1>

          <div className="w-8 h-[1px] bg-gradient-to-r from-transparent via-pink-500/30 to-transparent mx-auto text-fade-2" />

          {/* Emotional Message Blocks */}
          <div className="space-y-3.5 text-[12.5px] text-slate-300 leading-relaxed font-light text-left">
            <p className="text-fade-3">
              "လူတွေအများကြီးထဲကမှ မမကို ဆုံခွင့်ရခဲ့တာဟာ မောင်ဘဝရဲ့ အလှပဆုံး အလှည့်အပြောင်းတစ်ခုပဲ။ မမရဲ့ အပြုံးလေးတွေက မောင်ရဲ့ ပင်ပန်းသမျှတွေကို ချက်ချင်းပျောက်ကွယ်သွားစေနိုင်တဲ့ အစွမ်းရှိတယ် သိလား..."
            </p>

            <p className="text-fade-4">
              "တစ်ခါတလေ စကားများကြလို့ မောင်စိတ်ဆိုးအောင် လုပ်မိရင်လည်း ခွင့်လွှတ်ပေးပါနော်။ ဘာပဲဖြစ်ဖြစ် မောင်ဘက်ကတော့ မမတစ်ယောက်တည်းကိုပဲ အမြဲတမ်း ဦးစားပေးပြီး ချစ်သွားမှာပါ..."
            </p>
          </div>

          <div className="w-full h-[1px] bg-white/5 pt-1 text-fade-4" />

          {/* Sign off text */}
          <div className="text-right text-fade-4 pt-1">
            <p className="text-[10px] font-medium text-pink-400/90 tracking-wide">
              With Endless Love,
            </p>
            <p className="text-[11px] font-semibold text-white mt-0.5">
              Your Someone 🤍
            </p>
          </div>

        </div>

        {/* Footer Note */}
        <div className="text-center text-fade-4 pt-1">
          <p className="text-[9px] font-mono tracking-widest text-slate-600 uppercase">
            — Just for your eyes only —
          </p>
        </div>

      </div>
    </div>
  );
};

export default Dear;