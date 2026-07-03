import React from 'react';
import { useNavigate } from 'react-router-dom';
import date1 from "../assets/d-1.jpg";
import date2 from "../assets/d-2.jpg";

const DatePage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#06070D] flex flex-col items-center justify-center p-4 overflow-hidden font-sans select-none">
      
      {/* -------------------------------------------
          ANIMATION STYLES (NO BLUR - PURE SMOOTH MOTIONS)
      --------------------------------------------- */}
      <style>
        {`
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes floatLeft {
            0%, 100% { transform: translateY(0) rotate(-3deg); }
            50% { transform: translateY(-6px) rotate(-1deg); }
          }

          @keyframes floatRight {
            0%, 100% { transform: translateY(0) rotate(3deg); }
            50% { transform: translateY(-8px) rotate(5deg); }
          }

          @keyframes pulseGlow {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(1.1); }
          }

          .animate-fade-in-up { animation: fadeInUp 1s ease-out forwards; }
          .animate-float-left { animation: floatLeft 5s infinite ease-in-out; }
          .animate-float-right { animation: floatRight 5.5s infinite ease-in-out; }
          .bg-glow { animation: pulseGlow 8s infinite alternate ease-in-out; }
        `}
      </style>

      {/* Ambient Deep Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-gradient-to-tr from-rose-500/10 to-pink-500/5 rounded-full filter blur-[80px] bg-glow z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] z-0" />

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
          MAIN CONTENT CONTAINER (MAX MOBILE WIDTH)
      --------------------------------------------- */}
      <div className="w-full max-w-[340px] z-10 flex flex-col items-center space-y-5 animate-fade-in-up mt-8">
        
        {/* RESPONSIVE POLAROID IMAGES SECTION */}
        <div className="relative w-full aspect-[4/3] flex items-center justify-center">
          
          {/* Left Image Polaroid */}
          <div className="absolute left-[4%] w-[45%] p-2 bg-[#111322] border border-white/10 rounded-xl shadow-xl animate-float-left origin-bottom-left z-10">
            <div className="w-full aspect-[3/3.8] bg-[#06070D] rounded-lg overflow-hidden border border-white/5">
              <img 
                src={date1}
                alt="Our Memory 1" 
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            <p className="text-[9px] text-pink-300 text-center font-mono mt-2 tracking-wide truncate">TheBeginning</p>
          </div>

          {/* Right Image Polaroid */}
          <div className="absolute right-[4%] w-[45%] p-2 bg-[#111322] border border-white/10 rounded-xl shadow-xl animate-float-right origin-bottom-right z-0">
            <div className="w-full aspect-[3/3.8] bg-[#06070D] rounded-lg overflow-hidden border border-white/5">
              <img 
                src={date2} 
                alt="Our Memory 2" 
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            <p className="text-[9px] text-rose-300 text-center font-mono mt-2 tracking-wide truncate">YouAndMe ✨</p>
          </div>

        </div>

        {/* -------------------------------------------
            COMPACT LETTER / TEXT STORY SECTION
        --------------------------------------------- */}
        <div className="w-full h-fit bg-[#111322]/95 border border-white/10 p-5 rounded-[2rem] shadow-xl text-center space-y-3.5">
          
          <div className="flex justify-center">
            <span className="text-lg text-rose-500 animate-pulse">❤️</span>
          </div>

          <h2 className="text-base font-semibold text-white tracking-wide">
            Our First Date
          </h2>

          <p className="text-[12.5px] text-slate-300 leading-relaxed font-light px-1">
            "ပထမဆုံး ဆုံခဲ့ရတဲ့ အဲ့ဒီနေ့လေးကို အခုထိ မမေ့သေးဘူး သိလား။ မိုးရွာတဲ့ နေ့လေးမှာ တူတူဖက်ပြီး သွားခဲ့တာလေးကို သတိရနေစဲ ရင်တွေ တုန်လွန်းလို့ ဘာပြောရမှန်းမသိဘဲ ပြာယာခတ်နေခဲ့ရတဲ့ ကိုယ့်ရဲ့ ကမ္ဘာဦးနေ့လေးပေါ့... 🌸"
          </p>

          <div className="pt-1">
            <span className="inline-block text-[10px] font-medium tracking-widest text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
              3.10.2026
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DatePage;